import { WebSocketServer } from 'ws';
import { spawn } from 'child_process';

const wss = new WebSocketServer({ port: 3000 });

console.log("🚀 Server Jembatan RTMP & Signal siap di port 3000");
console.log("Menunggu koneksi dari browser...");

// Room Store for Signaling
const rooms = new Map(); // 'roomId' => Set<WebSocket>

wss.on('connection', (ws, req) => {

    // --- MODE 1: SIGNALING (REMOTE GUEST) ---
    // Extract query string manually since we don't have Express
    const urlParts = req.url.split('?');
    const path = urlParts[0];

    if (path === '/join') {
        const params = new URLSearchParams(urlParts[1]);
        const roomId = params.get('room') || 'default';
        const role = params.get('role') || 'guest';

        console.log(`[Signal] Client joined Room: ${roomId} as ${role}`);

        if (!rooms.has(roomId)) rooms.set(roomId, new Set());
        const room = rooms.get(roomId);
        room.add(ws);

        ws.isSignal = true;

        ws.on('message', (msg) => {
            // Broadcast to peers in same room
            room.forEach(client => {
                if (client !== ws && client.readyState === 1) { // 1 = OPEN
                    client.send(msg);
                }
            });
        });

        ws.on('close', () => {
            console.log(`[Signal] Client left ${roomId}`);
            room.delete(ws);
            if (room.size === 0) rooms.delete(roomId);
        });

        return; // Exit, don't run RTMP logic
    }


    // --- MODE 2: RTMP STREAMING (EXISTING LOGIC) ---
    console.log('🔌 Browser terhubung (Mode Stream).');

    let ffmpeg = null;
    let isStreaming = false;

    ws.on('message', (msg) => {
        // Cek apakah pesan adalah teks (JSON Config) atau Binary (Video Data)
        if (typeof msg === 'string' || msg instanceof String || (msg instanceof Buffer && msg[0] === 123)) { // 123 is '{'
            try {
                // Coba parse sebagai TEXT (Config)
                const text = msg.toString();
                if (text.startsWith('{')) {
                    const config = JSON.parse(text);
                    if (config.command === 'START') {
                        startFFmpeg(config);
                    } else if (config.command === 'STOP') {
                        stopFFmpeg();
                    }
                    return;
                }
            } catch (e) {
                // Ignore parsing error, treat as data if streaming
            }
        }

        // Jika FFmpeg sudah jalan, ini pasti data video binary
        if (isStreaming && ffmpeg && ffmpeg.stdin.writable) {
            ffmpeg.stdin.write(msg);
        }
    });

    ws.on('close', () => {
        if (!ws.isSignal) console.log('❌ Browser Stream putus.');
        stopFFmpeg();
    });

    function startFFmpeg(config) {
        if (isStreaming) return;

        console.log(`🎬 Memulai Stream ke: ${config.rtmpUrl} (Bitrate: ${config.bitrate})`);

        const rtmpUrl = config.rtmpUrl + '/' + config.streamKey;
        const ffmpegPath = './ffmpeg_bin/ffmpeg.exe'; // Ensure this path is correct

        // Spawn FFmpeg Process Dynamic
        ffmpeg = spawn(ffmpegPath, [
            '-i', '-',
            '-c:v', 'libx264',
            '-preset', 'ultrafast',
            '-tune', 'zerolatency',
            '-r', config.fps || '30',
            '-g', (parseInt(config.fps || 30) * 2).toString(),
            '-b:v', config.bitrate ? config.bitrate + 'k' : '2500k',
            '-c:a', 'aac',
            '-ar', '44100',
            '-b:a', '128k',
            '-f', 'flv',
            rtmpUrl
        ]);

        ffmpeg.stdin.on('error', (e) => console.log('FFmpeg STDIN Error (Mungkin putus):', e.message));

        ffmpeg.stderr.on('data', (data) => {
            // console.log(data.toString()); // Verbose log
        });

        ffmpeg.on('close', (code) => {
            console.log(`FFmpeg stopped code ${code}`);
            isStreaming = false;
        });

        isStreaming = true;
    }

    function stopFFmpeg() {
        if (ffmpeg) {
            console.log('🛑 Menghentikan FFmpeg...');
            try { ffmpeg.stdin.end(); } catch (e) { }
            try { ffmpeg.kill(); } catch (e) { }
            ffmpeg = null;
        }
        isStreaming = false;
    }
});
