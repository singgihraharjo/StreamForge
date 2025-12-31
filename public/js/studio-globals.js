/**
 * STUDIO GLOBALS
 * Shared state and configuration for all Studio modules.
 */

// -- STATE --
window.layers = {
    cam: true,
    screen: false,
    text: false,
    logo: false,
    media: false,
    replay: false
};

// -- ANIMATION STATE (Lower Third) --
window.ltState = { value: 0, target: 0 }; // 0 = Hidden, 1 = Visible

// -- MVC CONFIG --
window.serverConfig = window.studioConfig || {};
if (!window.serverConfig.layout_settings) window.serverConfig.layout_settings = {};

// -- HELPER: UI UPDATE --
window.updateToggleUI = function () {
    ['cam', 'screen', 'text', 'logo', 'media'].forEach(k => {
        const el = document.getElementById('layer' + k.charAt(0).toUpperCase() + k.slice(1));
        if (el) el.checked = window.layers[k];
    });
};

// -- HELPER: SILENT SAVE --
window.saveConfigSilent = function () {
    const payload = {
        rtmp_url: window.serverConfig.rtmp_url,
        stream_key: window.serverConfig.stream_key,
        layout_settings: window.serverConfig.layout_settings
    };

    const tokenToken = document.querySelector('meta[name="csrf-token"]');
    const token = tokenToken ? tokenToken.getAttribute('content') : '';

    fetch('/studio/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': token },
        body: JSON.stringify(payload)
    }).then(r => r.json()).then(d => {
        if (d.success) console.log("Configuration Saved (Silent)");
    });
};
