/**
 * STUDIO CORE (The Brain)
 * Centralized State Management & Event Bus.
 * Implements Singleton Pattern.
 */

const Studio = {
    // 1. CENTRAL STATE (Single Source of Truth)
    state: {
        layers: {
            cam: true,
            screen: false,
            text: false,
            logo: false,
            media: false,
            replay: false,
            guest: false
        },
        config: {}, // Loaded from Server
        isRunning: false,
        isStreaming: false,
        isRecording: false,

        // Lower Third State
        lt: { value: 0, target: 0 }
    },

    // 2. EVENT SYSTEM (Pub/Sub)
    events: new EventTarget(),

    emit(eventName, detail = {}) {
        // Console Log for Debugging Control
        // console.log(`[Event] ${eventName}`, detail); 
        this.events.dispatchEvent(new CustomEvent(eventName, { detail }));
    },

    on(eventName, callback) {
        this.events.addEventListener(eventName, (e) => callback(e.detail));
    },

    // 3. ACTIONS
    init(serverConfig) {
        this.state.config = serverConfig || {};
        if (!this.state.config.layout_settings) this.state.config.layout_settings = {};
        console.log("Studio Core Validated.");
        this.emit('INIT');
    },

    updateLayer(layerName, isActive) {
        if (this.state.layers[layerName] !== undefined) {
            this.state.layers[layerName] = isActive;
            this.emit('LAYER_UPDATE', { layer: layerName, active: isActive });
            this.emit('STATE_CHANGED');
        }
    },

    saveConfigSilent() {
        const payload = {
            rtmp_url: this.state.config.rtmp_url,
            stream_key: this.state.config.stream_key,
            layout_settings: this.state.config.layout_settings
        };

        const tokenToken = document.querySelector('meta[name="csrf-token"]');
        const token = tokenToken ? tokenToken.getAttribute('content') : '';

        fetch('/studio/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': token },
            body: JSON.stringify(payload)
        }).then(r => r.json()).then(d => {
            if (d.success) console.log("System Config Saved (Background)");
        });
    }
};

// Global Access Point
window.Studio = Studio;

// -- UI CONTROLLER (Reactive) --
// This ensures UI always matches State, adhering to DRY.
Studio.on('STATE_CHANGED', () => {
    const layers = Studio.state.layers;
    const map = {
        'cam': 'layerCam',
        'screen': 'layerScreen',
        'text': 'layerText',
        'logo': 'layerLogo',
        'media': 'layerMedia'
    };

    Object.keys(map).forEach(key => {
        const el = document.getElementById(map[key]);
        if (el && el.checked !== layers[key]) {
            el.checked = layers[key];
        }
    });
});
