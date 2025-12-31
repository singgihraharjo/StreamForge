/**
 * STUDIO STREAM MODULE
 * Handles WebSocket (RTMP Relay) & MediaRecorder interactions.
 * Decoupled from Mixer and UI logic.
 */

const StudioStream = {
    socket: null,
    recorder: null,

    start(stream, rtmpUrl, streamKey, bitrate = 2500000) {
        return new Promise((resolve, reject) => {
            if (!stream) return reject("No stream provided");

            // Fix: Clean URL, remove query params (Security)
            const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
            const wsUrl = `${protocol}//${window.location.hostname}:3000/rtmp`;

            this.socket = new WebSocket(wsUrl);

            this.socket.onopen = () => {
                console.log("[Stream] Connected to Relay");

                // FIX: Send Start Command First (Handshake)
                const configCommand = {
                    command: 'START',
                    rtmpUrl: rtmpUrl,
                    streamKey: streamKey,
                    bitrate: Math.round(bitrate / 1000), // Server expects kbps? No, server checks if bitrate string ends in 'k'. But let's check server logic.
                    fps: 30
                };

                // Server Logic Line 104: config.bitrate ? config.bitrate + 'k' : ...
                // If I send 2500, it becomes 2500k. Correct.
                // But studio-ui passes 2500000 (bits). 2500000 / 1000 = 2500.

                configCommand.bitrate = Math.round(bitrate / 1000);

                this.socket.send(JSON.stringify(configCommand));

                const options = {
                    mimeType: 'video/webm;codecs=h264',
                    videoBitsPerSecond: bitrate
                };

                try {
                    this.recorder = new MediaRecorder(stream, options);
                } catch (e) {
                    console.error("Codec H.264 not supported, falling back to default", e);
                    this.recorder = new MediaRecorder(stream); // Fallback
                }

                this.recorder.ondataavailable = (e) => {
                    if (e.data.size > 0 && this.socket.readyState === WebSocket.OPEN) {
                        this.socket.send(e.data);
                    }
                };

                this.recorder.start(200); // 200ms chunks
                Studio.state.isStreaming = true;
                Studio.emit('STREAM_STARTED');
                resolve();
            };

            this.socket.onerror = (e) => {
                console.error("[Stream] WS Error", e);
                this.stop();
                reject("Connection Error");
            };

            this.socket.onclose = () => {
                if (Studio.state.isStreaming) this.stop();
            };
        });
    },

    stop() {
        if (this.recorder && this.recorder.state !== 'inactive') {
            this.recorder.stop();
        }
        if (this.socket) {
            this.socket.send(JSON.stringify({ command: 'STOP' }));
            this.socket.close();
        }

        this.recorder = null;
        this.socket = null;

        Studio.state.isStreaming = false;
        Studio.emit('STREAM_STOPPED');
        console.log("[Stream] Stopped");
    }
};

// -- UI BINDINGS --
// Only listens to Core Events, doesn't touch DOM directly unless responding to event
Studio.on('STREAM_STARTED', () => {
    const btn = document.getElementById('btnStart');
    if (btn) {
        btn.innerHTML = 'STOP STREAMING';
        btn.classList.remove('btn-primary');
        btn.classList.add('bg-red-600', 'text-white', 'animate-pulse');
    }
});

Studio.on('STREAM_STOPPED', () => {
    const btn = document.getElementById('btnStart');
    if (btn) {
        btn.innerHTML = 'Start Streaming';
        btn.classList.add('btn-primary');
        btn.classList.remove('bg-red-600', 'text-white', 'animate-pulse');
    }
});
