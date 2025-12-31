/**
 * STUDIO AUDIO ENGINE
 * Web Audio API Graph: Source -> Compressor -> EQ -> Dest
 */

let audioCtx, audioSource, audioDest;
let nodeCompressor, nodeLow, nodeMid, nodeHigh;

async function initAudioChain(stream) {
    audioCtx = new AudioContext();
    audioSource = audioCtx.createMediaStreamSource(stream);
    audioDest = audioCtx.createMediaStreamDestination();

    // 1. Dynamics Compressor (Noise Gate-ish / Leveler)
    nodeCompressor = audioCtx.createDynamicsCompressor();
    nodeCompressor.threshold.value = -50;
    nodeCompressor.knee.value = 40;
    nodeCompressor.ratio.value = 12;
    nodeCompressor.attack.value = 0;
    nodeCompressor.release.value = 0.25;

    // 2. EQ: Low Shelf (Bass)
    nodeLow = audioCtx.createBiquadFilter();
    nodeLow.type = 'lowshelf';
    nodeLow.frequency.value = 320;
    nodeLow.gain.value = 0;

    // 3. EQ: Peaking (Mid)
    nodeMid = audioCtx.createBiquadFilter();
    nodeMid.type = 'peaking';
    nodeMid.frequency.value = 1000;
    nodeMid.Q.value = 0.5;
    nodeMid.gain.value = 0;

    // 4. EQ: High Shelf (Treble)
    nodeHigh = audioCtx.createBiquadFilter();
    nodeHigh.type = 'highshelf';
    nodeHigh.frequency.value = 3200;
    nodeHigh.gain.value = 0;

    // Initial Wiring (Bypass Compressor initially if unchecked)
    // Source -> Low -> Mid -> High -> Dest (Simple Default)
    audioSource.connect(nodeLow);
    nodeLow.connect(nodeMid);
    nodeMid.connect(nodeHigh);
    nodeHigh.connect(audioDest);

    // Viz
    setupAudioVisualizer(stream);

    console.log("Audio Engine Initialized");
}

// -- AUDIO VIZ --
function setupAudioVisualizer(stream) {
    // Note: We use a separate context mainly for viz to avoid messing with the processing chain's latency/graph
    // Or we can tap into the existing context. For simplicity/robustness, a simple analyser tap.
    const analyser = audioCtx.createAnalyser();
    const source = audioCtx.createMediaStreamSource(stream); // New source tap
    source.connect(analyser); // Only connect to analyser, not destination (to avoid double audio)

    analyser.fftSize = 64;
    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    // Target the new meter ID in the dock
    const viz = document.getElementById('testAudioMeter');

    function update() {
        if (!viz) return;
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
        let avg = sum / dataArray.length;
        let percent = Math.min(100, (avg / 128) * 100);

        viz.style.height = percent + '%';

        if (percent > 85) viz.style.background = '#ef4444';
        else if (percent > 60) viz.style.background = '#eab308';
        else viz.style.background = '#22c55e';

        requestAnimationFrame(update);
    }
    update();
}

// -- LISTENERS --
document.addEventListener('DOMContentLoaded', () => {
    // Enhancer Toggle
    document.getElementById('confAudioNoise')?.addEventListener('change', (e) => {
        if (!audioSource) return;

        // Rewire based on state
        // Safe disconnect
        try { audioSource.disconnect(); } catch (e) { }
        try { nodeCompressor.disconnect(); } catch (e) { }

        if (e.target.checked) {
            // Source -> Compressor -> EQ...
            audioSource.connect(nodeCompressor);
            nodeCompressor.connect(nodeLow);
        } else {
            // Source -> EQ...
            audioSource.connect(nodeLow);
        }
    });

    // EQ Sliders
    ['Low', 'Mid', 'High'].forEach(band => {
        document.getElementById(`eq${band}`)?.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            document.getElementById(`valEq${band}`).innerText = (val > 0 ? '+' : '') + val + 'dB';

            if (band === 'Low' && nodeLow) nodeLow.gain.value = val;
            if (band === 'Mid' && nodeMid) nodeMid.gain.value = val;
            if (band === 'High' && nodeHigh) nodeHigh.gain.value = val;
        });
    });
});
