/**
 * MIXER ENGINE
 * Composites multiple video sources and overlays onto a single Canvas.
 * Strictly Rendering & Capture Layer.
 */

const canvas = document.getElementById('mixerCanvas');
const ctx = canvas.getContext('2d');
let isRunning = false;
window.mixedStream = null; // Exposed for Stream Module

// -- SOURCES --
const sourceCam = document.getElementById('sourceCam');
const sourceScreen = document.getElementById('sourceScreen');
const sourceMedia = document.getElementById('sourceMedia');
const sourceLogo = document.getElementById('sourceLogo');
const sourceReplay = document.getElementById('sourceReplay');

// -- INIT --
window.addEventListener('DOMContentLoaded', () => {
    // Wait for Config Injection
    if (window.studioConfig) {
        Studio.init(window.studioConfig);
    }

    // Start Engine
    initMixer();

    // Init Modules
    if (window.initMediaSource) window.initMediaSource();
    if (window.initScenes) window.initScenes();
});

// -- MIXER ENGINE START --
async function initMixer() {
    if (isRunning) return;

    const constraints = { video: { width: 1280, height: 720 }, audio: true };

    try {
        const camStream = await navigator.mediaDevices.getUserMedia(constraints);
        sourceCam.srcObject = camStream;
        await sourceCam.play();

        // Init Audio
        if (window.initAudioChain) await window.initAudioChain(camStream);

        isRunning = true;
        drawLoop();

        // Capture Stream
        const configuredFps = Studio.state.config.layout_settings?.fps || 30;
        const canvasStream = canvas.captureStream(parseInt(configuredFps));

        // Add Audio Track (Processed or Raw)
        // Note: AudioDest is global from studio-audio.js
        if (typeof audioDest !== 'undefined' && audioDest.stream) {
            const processedTrack = audioDest.stream.getAudioTracks()[0];
            if (processedTrack) canvasStream.addTrack(processedTrack);
        } else {
            const audioTrack = camStream.getAudioTracks()[0];
            if (audioTrack) canvasStream.addTrack(audioTrack);
        }

        window.mixedStream = canvasStream;

        // Start Replay Buffer
        startReplayBuffer(canvasStream);

        console.log("Mixer Engine Started via Studio Core");

    } catch (e) {
        console.error("Engine Init Failed:", e);
        ctx.fillStyle = '#111';
        ctx.fillRect(0, 0, 1280, 720);
        ctx.fillStyle = 'white';
        ctx.font = '20px Arial';
        ctx.fillText("Camera Access Denied or Not Found", 50, 50);
    }
}

// -- THE DRAW LOOP --
function drawLoop() {
    if (!isRunning) return;

    // Clear
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const layers = Studio.state.layers;

    // 0. REPLAY LAYER (Override)
    if (layers.replay && sourceReplay) {
        if (sourceReplay) ctx.drawImage(sourceReplay, 0, 0, 1280, 720);

        if (Date.now() % 1000 < 500) {
            ctx.fillStyle = '#cc0000';
            ctx.fillRect(50, 50, 120, 40);
            ctx.fillStyle = 'white';
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText("REPLAY", 65, 78);
        }
        return requestAnimationFrame(drawLoop);
    }

    // 0.5 MEDIA LAYER (Fullscreen)
    // Solo mode: If Media is active, we skip Cam/Screen
    if (layers.media && sourceMedia) {
        ctx.drawImage(sourceMedia, 0, 0, 1280, 720);
        return requestAnimationFrame(drawLoop);
    }

    // Define composite vars early
    const isCam = layers.cam;
    const isScreen = layers.screen && sourceScreen.srcObject && sourceScreen.srcObject.active;

    // 0.6 GUEST LAYER (Split Screen Interview Mode)
    const sourceGuest = document.getElementById('sourceGuest');
    if (layers.guest && sourceGuest && sourceGuest.srcObject) {
        // Split Screen: Host Left, Guest Right
        if (isCam) {
            ctx.drawImage(sourceCam, 0, 0, 640, 720); // Left Half
        }
        ctx.drawImage(sourceGuest, 640, 0, 640, 720); // Right Half

        // Divider Line
        ctx.strokeStyle = '#0078d7';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(640, 0);
        ctx.lineTo(640, 720);
        ctx.stroke();

        // Skip other layers, go to overlays
        if (layers.logo) {
            try { ctx.drawImage(sourceLogo, 20, 20, 100, 30); } catch (e) { }
        }
        drawLowerThird(ctx, layers.text);
        return requestAnimationFrame(drawLoop);
    }

    // 1. COMPOSITE LAYER (Cam + Screen)

    if (isScreen) {
        // BG: Screen
        ctx.drawImage(sourceScreen, 0, 0, 1280, 720);
        // FG: PIP Cam
        if (isCam) {
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.strokeRect(1280 - 330, 720 - 190, 320, 180);
            ctx.drawImage(sourceCam, 1280 - 330, 720 - 190, 320, 180);
        }
    } else if (isCam) {
        // Full Cam
        ctx.drawImage(sourceCam, 0, 0, 1280, 720);
    }

    // 3. LOGO
    if (layers.logo) {
        try { ctx.drawImage(sourceLogo, 20, 20, 100, 30); } catch (e) { }
    }

    // 4. LOWER THIRD (Animated)
    drawLowerThird(ctx, layers.text);

    requestAnimationFrame(drawLoop);
}

// -- LOWER THIRD LOGIC --
function drawLowerThird(ctx, isActive) {
    const lt = Studio.state.lt;
    lt.target = isActive ? 1 : 0;

    // Read Local Settings (Direct DOM access for perf is okay in Draw Loop)
    const animType = document.getElementById('ltAnimType')?.value || 'slide';
    const animSpeed = parseFloat(document.getElementById('ltAnimSpeed')?.value || 0.1);

    // LERP
    lt.value += (lt.target - lt.value) * animSpeed;

    if (lt.value <= 0.01) return;

    const title = document.getElementById('ltTitle')?.value || "BREAKING NEWS";
    const subtitle = document.getElementById('ltSubtitle')?.value || "Live Report";

    let xOffset = 0, scale = 1, opacity = lt.value;
    const baseY = 560;

    if (animType === 'slide') xOffset = (1 - lt.value) * -150;
    else if (animType === 'pop') scale = lt.value;

    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(xOffset, 0);

    if (animType === 'pop') {
        ctx.translate(140, baseY + 40);
        ctx.scale(scale, scale);
        ctx.translate(-140, -(baseY + 40));
    }

    // Graphics
    ctx.fillStyle = '#0078d7';
    ctx.fillRect(50, baseY, 600, 50);
    ctx.fillStyle = '#005a9e';
    ctx.fillRect(50, baseY + 50, 450, 30);

    // Text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px Arial';
    ctx.fillText(title.toUpperCase(), 70, baseY + 35);

    ctx.fillStyle = '#e5e5e5';
    ctx.font = '18px Arial';
    ctx.fillText(subtitle, 70, baseY + 72);

    ctx.restore();
}

// -- REPLAY BUFFER (Keeping it simple here for now) --
let replayRecorder;
let replayChunks = [];
const REPLAY_DURATION_MS = 10000;
const CHUNK_INTERVAL = 1000;

function startReplayBuffer(stream) {
    try {
        replayRecorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9', videoBitsPerSecond: 2500000 });
        replayRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                replayChunks.push(e.data);
                if (replayChunks.length > 20) replayChunks.shift(); // Keep ~20s
            }
        };
        replayRecorder.start(1000);
    } catch (e) {
        console.warn("[Mixer] Replay buffer init failed", e);
    }
}

// Replay Button Listener (Can move to UI later but tightly coupled to chunks)
const btnReplay = document.getElementById('btnReplay');
if (btnReplay) {
    btnReplay.addEventListener('click', () => {
        if (replayChunks.length < 5) return alert("Buffering...");
        const blob = new Blob(replayChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);

        const v = document.getElementById('sourceReplay');
        v.src = url;

        v.onloadedmetadata = () => {
            v.play();
            Studio.updateLayer('replay', true);
        };
        v.onended = () => {
            Studio.updateLayer('replay', false);
            URL.revokeObjectURL(url);
        };
    });
}
