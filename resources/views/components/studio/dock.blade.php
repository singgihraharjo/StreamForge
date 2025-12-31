<div class="obs-dock-container" id="dockContainer">
    
    <!-- DOCK 1: SCENES -->
    <div class="dock-panel" id="dock-scenes" draggable="true">
        <div class="dock-header">
            <div class="flex items-center">
                <i class="ph-fill ph-dots-six-vertical drag-handle"></i>
                <span>Scenes</span>
            </div>
            <i class="ph-bold ph-plus hover:text-white cursor-pointer"></i>
        </div>
        <div class="dock-content grid grid-cols-3 gap-2 p-2 bg-[#222]">
            <div id="scene-1" class="scene-item aspect-video bg-[#333] border-2 border-[#0078d7] hover:bg-[#444] cursor-pointer flex flex-col items-center justify-center relative group">
                <i class="ph-duotone ph-video-camera text-2xl mb-1 text-gray-400 group-hover:text-white"></i>
                <span class="text-[10px] text-gray-400 font-bold group-hover:text-white">TALK</span>
                <div class="absolute top-1 right-1 p-1 bg-black/50 hover:bg-blue-600 rounded text-white opacity-0 group-hover:opacity-100 transition-all btn-save-scene" data-scene="scene-1" title="Save Current Layout to This Scene"><i class="ph-bold ph-floppy-disk"></i></div>
            </div>
            <div id="scene-2" class="scene-item aspect-video bg-[#333] border border-[#444] hover:bg-[#444] cursor-pointer flex flex-col items-center justify-center relative group">
                <i class="ph-duotone ph-presentation-chart text-2xl mb-1 text-gray-400 group-hover:text-white"></i>
                <span class="text-[10px] text-gray-400 font-bold group-hover:text-white">SCREEN</span>
                <div class="absolute top-1 right-1 p-1 bg-black/50 hover:bg-blue-600 rounded text-white opacity-0 group-hover:opacity-100 transition-all btn-save-scene" data-scene="scene-2" title="Save Current Layout to This Scene"><i class="ph-bold ph-floppy-disk"></i></div>
            </div>
            <div id="scene-3" class="scene-item aspect-video bg-[#333] border border-[#444] hover:bg-[#444] cursor-pointer flex flex-col items-center justify-center relative group">
                <i class="ph-duotone ph-film-strip text-2xl mb-1 text-gray-400 group-hover:text-white"></i>
                <span class="text-[10px] text-gray-400 font-bold group-hover:text-white">MEDIA</span>
                <div class="absolute top-1 right-1 p-1 bg-black/50 hover:bg-blue-600 rounded text-white opacity-0 group-hover:opacity-100 transition-all btn-save-scene" data-scene="scene-3" title="Save Current Layout to This Scene"><i class="ph-bold ph-floppy-disk"></i></div>
            </div>
        </div>
    </div>

    <!-- DOCK 2: SOURCES -->
    <div class="dock-panel" id="dock-sources" draggable="true">
        <div class="dock-header">
                <div class="flex items-center">
                <i class="ph-fill ph-dots-six-vertical drag-handle"></i>
                <span>Sources</span>
            </div>
            <i class="ph-bold ph-plus hover:text-white cursor-pointer"></i>
        </div>
        <div class="dock-content p-2 space-y-1 bg-[#222]">
            <div class="flex items-center justify-between bg-[#1f1f1f] p-1.5 rounded border border-[#333] hover:border-[#555]">
                <div class="flex items-center gap-2">
                    <i class="ph-bold ph-video-camera text-blue-500"></i>
                    <span class="text-xs">Camera</span>
                </div>
                 <div class="flex items-center gap-2">
                     <i class="ph-bold ph-gear text-gray-500 hover:text-white cursor-pointer text-xs"></i>
                     <label class="switch scale-75"><input type="checkbox" id="layerCam" checked><span class="slider round"></span></label>
                 </div>
            </div>
            <div class="flex items-center justify-between bg-[#1f1f1f] p-1.5 rounded border border-[#333] hover:border-[#555]">
                <div class="flex items-center gap-2">
                    <i class="ph-bold ph-desktop text-green-500"></i>
                    <span class="text-xs">Screen Share</span>
                </div>
                 <div class="flex items-center gap-2">
                     <label class="switch scale-75"><input type="checkbox" id="layerScreen"><span class="slider round"></span></label>
                 </div>
            </div>
            <!-- Media Source -->
             <div class="flex items-center justify-between bg-[#1f1f1f] p-1.5 rounded border border-[#333] hover:border-[#555]">
                <div class="flex items-center gap-2">
                    <i class="ph-bold ph-film-reel text-purple-500"></i>
                    <span class="text-xs truncate max-w-[80px]" id="lblMediaName">Media File</span>
                    <i id="btnPickMedia" class="ph-bold ph-folder-open hover:text-white cursor-pointer text-gray-400" title="Open File"></i>
                </div>
                 <div class="flex items-center gap-2">
                     <label class="switch scale-75"><input type="checkbox" id="layerMedia"><span class="slider round"></span></label>
                 </div>
            </div>
            <!-- Remote Guest -->
            <div class="flex items-center justify-between bg-[#1f1f1f] p-1.5 rounded border border-[#333] hover:border-[#555]">
                <div class="flex items-center gap-2">
                    <i class="ph-bold ph-user-circle text-orange-500"></i>
                    <span class="text-xs">Remote Guest</span>
                    <i id="btnInviteGuest" class="ph-bold ph-link hover:text-white cursor-pointer text-gray-400" title="Copy Invite Link"></i>
                </div>
                <div class="flex items-center gap-2">
                    <label class="switch scale-75"><input type="checkbox" id="layerGuest"><span class="slider round"></span></label>
                </div>
            </div>
            <!-- Lower Third -->
            <div class="px-2 py-2 bg-[#2a2a2a] border border-[#333] rounded space-y-1">
                <div class="flex items-center justify-between mb-1">
                     <div class="flex items-center gap-2">
                        <i class="ph-bold ph-text-t text-yellow-500"></i>
                        <span class="text-xs">Lower Third</span>
                    </div>
                     <label class="switch scale-75"><input type="checkbox" id="layerText"><span class="slider round"></span></label>
                </div>
                <input type="text" id="ltTitle" value="BREAKING NEWS" placeholder="Headline" class="w-full bg-[#111] border border-[#444] text-[10px] text-white px-1.5 py-1 outline-none font-bold mb-0.5">
                <input type="text" id="ltSubtitle" value="Live coverage from Studio 1" placeholder="Subtitle" class="w-full bg-[#111] border border-[#444] text-[10px] text-gray-400 px-1.5 py-1 outline-none">
                 <div class="flex items-center gap-1 mt-1">
                    <span class="text-[9px] text-gray-500">ANIM:</span>
                    <select id="ltAnimType" class="bg-[#111] border border-[#444] text-[9px] text-gray-300 p-0.5 rounded outline-none flex-1">
                        <option value="slide">Slide</option>
                        <option value="fade">Fade</option>
                        <option value="pop">Pop</option>
                    </select>
                </div>
            </div>

            <div class="flex items-center justify-between bg-[#1f1f1f] p-1.5 rounded border border-[#333] hover:border-[#555]">
                <div class="flex items-center gap-2">
                    <i class="ph-bold ph-image text-pink-500"></i>
                    <span class="text-xs">Logo Overlay</span>
                </div>
                 <div class="flex items-center gap-2">
                     <label class="switch scale-75"><input type="checkbox" id="layerLogo"><span class="slider round"></span></label>
                 </div>
            </div>
        </div>
    </div>

    <!-- DOCK 3: AUDIO MIXER -->
    <div class="dock-panel" id="dock-mixer" draggable="true">
        <div class="dock-header">
                <div class="flex items-center">
                <i class="ph-fill ph-dots-six-vertical drag-handle"></i>
                <span>Audio Mixer</span>
            </div>
            <i id="btnAudioSettings" class="ph-bold ph-gear hover:text-white cursor-pointer"></i>
        </div>
        <div class="dock-content flex flex-row items-end p-2 bg-[#222] gap-2">
            <div class="mixer-channel flex-1"><div class="meter-track h-full w-2"><div id="testAudioMeter" class="meter-fill h-0"></div></div><span class="fader-val">-INF</span><button id="btnMute" class="mt-1 p-0.5 w-full bg-[#333] border border-[#444] rounded text-[10px] hover:bg-gray-700 text-gray-300"><i class="ph-bold ph-microphone"></i></button><span class="text-[9px] font-bold text-gray-500 mt-1">MIC</span></div>
            <div class="mixer-channel flex-1"><div class="meter-track h-full w-2"><div class="meter-fill h-1/3 bg-green-500"></div></div><span class="fader-val">-12</span><button class="mt-1 p-0.5 w-full bg-[#333] border border-[#444] rounded text-[10px] hover:bg-gray-700 text-gray-300"><i class="ph-bold ph-speaker-high"></i></button><span class="text-[9px] font-bold text-gray-500 mt-1">DSK</span></div>
        </div>
    </div>

    <!-- DOCK 4: CONTROLS -->
    <div class="dock-panel" id="dock-controls" draggable="true">
        <div class="dock-header">
                <div class="flex items-center">
                <i class="ph-fill ph-dots-six-vertical drag-handle"></i>
                <span>Controls</span>
            </div>
        </div>
        <div class="dock-content p-2 space-y-2 bg-[#222]">
            <button id="btnStart" class="obs-btn w-full btn-primary py-2 text-xs">Start Streaming</button>
            <div class="grid grid-cols-2 gap-1"><button id="btnRecordTest" class="obs-btn"><i class="ph-fill ph-record text-red-500"></i> Rec</button><button id="btnReplay" class="obs-btn">Replay</button></div>
            <div class="h-px bg-[#333] my-1"></div>
            <button id="btnCamToggle" class="obs-btn w-full"><i class="ph-bold ph-video-camera-slash"></i> Toggle Cam</button>
            <button id="btnPip" class="obs-btn w-full"><i class="ph-bold ph-picture-in-picture"></i> PIP Mode</button>
            <div class="h-px bg-[#333] my-1"></div>
            <button id="btnSettings" class="obs-btn w-full">Settings</button>
            <button id="endCall" class="obs-btn w-full btn-danger">Exit</button>
        </div>
    </div>

</div>
