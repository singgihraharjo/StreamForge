/**
 * STUDIO UI CONTROLLER
 * Handles DOM updates via Event Bus. Logic-less View Layer.
 */

// 1. Initial State Sync
// 1. Initial State Sync
Studio.on('INIT', () => {
    // 1. Populate Inputs from Config
    const config = Studio.state.config;

    // Fix: Updated IDs to match settings-modal.blade.php
    if (document.getElementById('confRtmpUrl')) {
        document.getElementById('confRtmpUrl').value = config.rtmp_url || '';
    }
    if (document.getElementById('confStreamKey')) {
        document.getElementById('confStreamKey').value = config.stream_key || '';
    }

    // Populate Bitrate if in layout_settings
    if (config.layout_settings && config.layout_settings.bitrate) {
        const el = document.getElementById('confVideoBitrate');
        if (el) el.value = config.layout_settings.bitrate;
    }

    // 2. Populate Toggles
    synchToggles();
});

// 2. Layer Toggle Sync
function synchToggles() {
    const layers = Studio.state.layers;
    safeCheck('layerCam', layers.cam);
    safeCheck('layerScreen', layers.screen);
    safeCheck('layerText', layers.text);
    safeCheck('layerLogo', layers.logo);
    safeCheck('layerMedia', layers.media);
    safeCheck('layerGuest', layers.guest);
}

function safeCheck(id, val) {
    const el = document.getElementById(id);
    if (el) el.checked = val;
}

// 3. LISTENERS (User Input -> Emit Action)
document.addEventListener('DOMContentLoaded', () => {

    // Toggles
    linkToggle('layerCam', 'cam');
    linkToggle('layerScreen', 'screen');
    linkToggle('layerText', 'text');
    linkToggle('layerLogo', 'logo');
    linkToggle('layerGuest', 'guest');

    // Media Special Logic
    const mediaToggle = document.getElementById('layerMedia');
    if (mediaToggle) {
        mediaToggle.addEventListener('change', (e) => {
            Studio.updateLayer('media', e.target.checked);
            const v = document.getElementById('sourceMedia');
            if (e.target.checked) v?.play(); else v?.pause();
        });
    }

    // Stream Button
    const btnStream = document.getElementById('btnStart');
    if (btnStream) {
        btnStream.addEventListener('click', () => {
            if (Studio.state.isStreaming) {
                StudioStream.stop();
            } else {
                // Read fresh values from State (which should be updated on Save)
                // But if user didn't save, we should maybe read from DOM or warn?
                // Let's rely on State being Source of Truth.
                StudioStream.start(
                    window.mixedStream,
                    Studio.state.config.rtmp_url,
                    Studio.state.config.stream_key,
                    // Parse Bitrate from state or default 2500000
                    (Studio.state.config.layout_settings?.bitrate || 2500) * 1000
                ).catch(err => alert(err));
            }
        });
    }

    // --- SETTINGS MODAL LOGIC ---
    const modal = document.getElementById('settingsModal');
    const btnSettings = document.getElementById('btnSettings');
    const btnCancel = document.getElementById('btnCancelSettings');
    const btnSave = document.getElementById('btnSaveSettings');

    // Open
    if (btnSettings && modal) {
        btnSettings.addEventListener('click', () => {
            modal.classList.remove('hidden');
            // Refresh fields from state in case they were changed externally
            const config = Studio.state.config;
            document.getElementById('confRtmpUrl').value = config.rtmp_url || '';
            document.getElementById('confStreamKey').value = config.stream_key || '';
        });
    }

    // Close
    if (btnCancel && modal) {
        btnCancel.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }

    // Save
    if (btnSave) {
        btnSave.addEventListener('click', () => {
            const rtmpUrl = document.getElementById('confRtmpUrl').value;
            const streamKey = document.getElementById('confStreamKey').value;
            const bitrate = document.getElementById('confVideoBitrate').value;

            // Update State
            Studio.state.config.rtmp_url = rtmpUrl;
            Studio.state.config.stream_key = streamKey;

            if (!Studio.state.config.layout_settings) Studio.state.config.layout_settings = {};
            Studio.state.config.layout_settings.bitrate = bitrate;

            // Persist
            Studio.saveConfigSilent();

            // Close
            modal.classList.add('hidden');
        });
    }

    // Tabs
    const tabs = document.querySelectorAll('.tab-item');
    const panes = document.querySelectorAll('.tab-pane');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Reset Tabs
            tabs.forEach(t => {
                t.classList.remove('bg-[#0078d7]', 'text-white', 'font-bold');
                t.classList.add('text-gray-300', 'hover:bg-[#333]');
            });
            // Activate Clicked
            tab.classList.remove('text-gray-300', 'hover:bg-[#333]');
            tab.classList.add('bg-[#0078d7]', 'text-white', 'font-bold');

            // Show Pane
            const targetId = tab.dataset.tab;
            panes.forEach(p => p.classList.add('hidden'));
            document.getElementById(targetId)?.classList.remove('hidden');
        });
    });
});

function linkToggle(id, layerName) {
    document.getElementById(id)?.addEventListener('change', (e) => {
        Studio.updateLayer(layerName, e.target.checked);
    });
}
