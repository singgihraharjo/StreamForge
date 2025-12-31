/**
 * STUDIO SCENES & MEDIA SOURCE
 * Handles presets and file loading.
 * Uses Studio Core.
 */

// -- MEDIA SOURCE LOGIC --
function initMediaSource() {
    const btnPick = document.getElementById('btnPickMedia');
    const inpFile = document.getElementById('inpMediaFile');
    const lblName = document.getElementById('lblMediaName');
    const sourceMedia = document.getElementById('sourceMedia');

    if (btnPick && inpFile) {
        btnPick.addEventListener('click', () => inpFile.click());
        inpFile.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                const file = e.target.files[0];
                lblName.innerText = file.name;
                const url = URL.createObjectURL(file);
                sourceMedia.src = url;
                sourceMedia.play();

                // Actions
                Studio.updateLayer('media', true);
            }
        });
    }
}

// -- SCENE SWITCHING LOGIC --
function initScenes() {
    const defaultScenes = {
        'scene-1': { cam: true, screen: false, media: false, text: true, logo: true }, // TALK
        'scene-2': { cam: true, screen: true, media: false, text: true, logo: true },  // SCREEN
        'scene-3': { cam: false, screen: false, media: true, text: false, logo: false } // MEDIA
    };

    // Load from Core State
    let scenes = Studio.state.config.layout_settings.scenes || defaultScenes;
    // Sync back
    Studio.state.config.layout_settings.scenes = scenes;

    // Media Helper
    const sourceMedia = document.getElementById('sourceMedia');

    // 1. Scene Switching
    Object.keys(scenes).forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;

        el.addEventListener('click', (e) => {
            // Ignore if clicked on save button
            if (e.target.closest('.btn-save-scene')) return;

            const config = scenes[id]; // { cam: true, ... }

            // Apply all states from scene config
            Object.keys(Studio.state.layers).forEach(key => {
                if (config[key] !== undefined) {
                    Studio.state.layers[key] = config[key];
                } else if (key !== 'replay') {
                    // Default false if not in config (except replay which is special)
                    Studio.state.layers[key] = false;
                }
            });

            Studio.emit('STATE_CHANGED');

            // Visual Active State
            document.querySelectorAll('.scene-item').forEach(d => d.classList.remove('border-[#0078d7]', 'border-2'));
            el.classList.add('border-[#0078d7]', 'border-2');

            // Specific Media Logic
            if (Studio.state.layers.media) {
                sourceMedia?.play();
                sourceMedia.muted = false;
            } else {
                sourceMedia?.pause();
            }
        });
    });

    // 2. Scene Saving
    document.querySelectorAll('.btn-save-scene').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const sceneId = btn.getAttribute('data-scene');

            if (confirm(`Save current visible layers to ${sceneId.toUpperCase()}?`)) {
                // Capture State
                const currentState = { ...Studio.state.layers };
                // Remove runtime-only flags like replay if needed
                delete currentState.replay;

                // Update Memory
                scenes[sceneId] = currentState;
                // Sync to Config
                Studio.state.config.layout_settings.scenes = scenes;

                // Save
                Studio.saveConfigSilent();
            }
        });
    });
}
