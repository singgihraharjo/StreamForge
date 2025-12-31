<div id="settingsModal" class="fixed inset-0 bg-black/60 z-50 hidden flex items-center justify-center font-sans">
    <div class="bg-[#2b2b2b] w-[640px] h-[450px] shadow-2xl border border-[#444] flex flex-col text-[#e0e0e0] rounded-sm">
        <div class="flex justify-between items-center p-2 bg-[#1f1f1f] border-b border-[#111]">
            <span class="font-bold ml-2 text-sm">Settings</span>
            <button id="btnCancelSettings" class="text-gray-400 hover:text-white px-2"><i class="ph-bold ph-x"></i></button>
        </div>
        <div class="flex flex-1 overflow-hidden">
            <!-- SIDEBAR -->
            <div class="w-36 bg-[#262626] border-r border-[#111] p-2 space-y-0.5 text-xs select-none" id="settingsSidebar">
                <div data-tab="tab-stream" class="tab-item bg-[#0078d7] text-white p-2 rounded cursor-pointer font-bold flex gap-2"><i class="ph-bold ph-broadcast"></i> Stream</div>
                <div data-tab="tab-output" class="tab-item p-2 rounded cursor-pointer hover:bg-[#333] text-gray-300 flex gap-2"><i class="ph-bold ph-faders"></i> Output</div>
                <div data-tab="tab-video" class="tab-item p-2 rounded cursor-pointer hover:bg-[#333] text-gray-300 flex gap-2"><i class="ph-bold ph-film-strip"></i> Video</div>
                <div data-tab="tab-audio" class="tab-item p-2 rounded cursor-pointer hover:bg-[#333] text-gray-300 flex gap-2"><i class="ph-bold ph-speaker-high"></i> Audio</div>
            </div>

            <!-- CONTENT -->
            <div class="flex-1 p-4 bg-[#2b2b2b] overflow-y-auto" id="settingsContent">
                
                <!-- TAB: STREAM -->
                <div id="tab-stream" class="tab-pane space-y-4">
                    <fieldset class="border border-[#444] p-3 rounded-sm">
                        <legend class="text-xs px-1 text-gray-400">Stream Information</legend>
                        <div class="space-y-3">
                            <div class="flex items-center justify-between"><label class="w-24 text-gray-400 text-xs text-right pr-3">Service</label><select class="flex-1 bg-[#1f1f1f] border border-[#444] p-1.5 rounded text-xs outline-none focus:border-[#0078d7]"><option>Custom...</option><option>YouTube - RTMPS</option><option>Twitch</option></select></div>
                            <div class="flex items-center justify-between"><label class="w-24 text-gray-400 text-xs text-right pr-3">Server</label><input type="text" id="confRtmpUrl" class="flex-1 bg-[#1f1f1f] border border-[#444] p-1.5 rounded text-xs outline-none focus:border-[#0078d7] text-white"></div>
                            <div class="flex items-center justify-between"><label class="w-24 text-gray-400 text-xs text-right pr-3">Stream Key</label><div class="flex-1 flex gap-1"><input type="password" id="confStreamKey" class="flex-1 bg-[#1f1f1f] border border-[#444] p-1.5 rounded text-xs outline-none focus:border-[#0078d7] text-white"><button class="bg-[#333] border border-[#444] px-2 text-xs rounded hover:bg-[#444]">Show</button></div></div>
                        </div>
                    </fieldset>
                </div>

                <!-- TAB: OUTPUT -->
                <div id="tab-output" class="tab-pane hidden space-y-4">
                     <fieldset class="border border-[#444] p-3 rounded-sm">
                        <legend class="text-xs px-1 text-gray-400">Streaming (Simple)</legend>
                        <div class="space-y-3">
                            <div class="flex items-center justify-between">
                                <label class="w-24 text-gray-400 text-xs text-right pr-3">Video Bitrate</label>
                                <div class="flex-1 flex items-center gap-2">
                                    <input type="number" id="confVideoBitrate" value="2500" step="100" class="w-24 bg-[#1f1f1f] border border-[#444] p-1.5 rounded text-xs outline-none focus:border-[#0078d7] text-white">
                                    <span class="text-xs text-gray-500">Kbps</span>
                                </div>
                            </div>
                            <div class="flex items-center justify-between">
                                <label class="w-24 text-gray-400 text-xs text-right pr-3">Encoder</label>
                                <select class="flex-1 bg-[#1f1f1f] border border-[#444] p-1.5 rounded text-xs outline-none"><option>Software (x264)</option><option>Hardware (NVENC)</option></select>
                            </div>
                            <div class="flex items-center justify-between">
                                <label class="w-24 text-gray-400 text-xs text-right pr-3">Audio Bitrate</label>
                                <select id="confAudioBitrate" class="w-24 bg-[#1f1f1f] border border-[#444] p-1.5 rounded text-xs outline-none">
                                    <option value="128000">128</option>
                                    <option value="160000" selected>160</option>
                                    <option value="320000">320</option>
                                </select>
                            </div>
                        </div>
                    </fieldset>
                </div>

                <!-- TAB: VIDEO -->
                <div id="tab-video" class="tab-pane hidden space-y-4">
                     <fieldset class="border border-[#444] p-3 rounded-sm">
                        <legend class="text-xs px-1 text-gray-400">Video Settings</legend>
                        <div class="space-y-3">
                             <div class="flex items-center justify-between">
                                <label class="w-32 text-gray-400 text-xs text-right pr-3">Base Resolution</label>
                                <select id="confResBase" class="flex-1 bg-[#1f1f1f] border border-[#444] p-1.5 rounded text-xs outline-none">
                                    <option value="1920x1080">1920x1080</option>
                                    <option value="1280x720" selected>1280x720</option>
                                </select>
                            </div>
                            <div class="flex items-center justify-between">
                                <label class="w-32 text-gray-400 text-xs text-right pr-3">FPS Value</label>
                                <select id="confFps" class="flex-1 bg-[#1f1f1f] border border-[#444] p-1.5 rounded text-xs outline-none">
                                    <option value="30">30 Common FPS Values</option>
                                    <option value="60">60 Common FPS Values</option>
                                </select>
                            </div>
                        </div>
                    </fieldset>
                    
                    <fieldset class="border border-[#444] p-3 rounded-sm">
                        <legend class="text-xs px-1 text-gray-400">Video Sources</legend>
                         <div class="space-y-2">
                             <div class="flex items-center gap-2"><label class="w-24 text-gray-400 text-xs text-right pr-3">Camera</label><select id="videoSource" class="flex-1 bg-[#1f1f1f] border border-[#444] p-1.5 rounded text-xs outline-none focus:border-[#0078d7] text-white"></select></div>
                             <div class="flex justify-end"><button id="btnStartTest" class="bg-[#333] hover:bg-[#444] border border-[#555] px-3 py-1 rounded text-[10px] flex items-center gap-1"><i class="ph-bold ph-video-camera"></i> Test Cam</button></div>
                        </div>
                    </fieldset>
                </div>

                <!-- TAB: AUDIO -->
                <div id="tab-audio" class="tab-pane hidden space-y-4">
                     <fieldset class="border border-[#444] p-3 rounded-sm">
                        <legend class="text-xs px-1 text-gray-400">Audio Processing (FX)</legend>
                        <div class="space-y-4">
                            <!-- Noise Suppression -->
                            <div class="flex items-center justify-between">
                                <label class="text-gray-400 text-xs">Vocal Enhancer (Noise Gate/Comp)</label>
                                <label class="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" id="confAudioNoise" class="sr-only peer">
                                    <div class="w-9 h-5 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                                </label>
                            </div>
                            
                            <!-- 3-Band EQ -->
                            <div class="space-y-2 pt-2 border-t border-[#333]">
                                <div class="text-[10px] text-gray-500 font-bold uppercase mb-2">3-Band Equalizer</div>
                                
                                <div class="flex items-center gap-2">
                                    <span class="w-8 text-[10px] text-gray-400">LOW</span>
                                    <input type="range" id="eqLow" min="-12" max="12" value="0" step="1" class="flex-1 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer">
                                    <span class="w-6 text-[10px] text-right text-yellow-500" id="valEqLow">0dB</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <span class="w-8 text-[10px] text-gray-400">MID</span>
                                    <input type="range" id="eqMid" min="-12" max="12" value="0" step="1" class="flex-1 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer">
                                    <span class="w-6 text-[10px] text-right text-green-500" id="valEqMid">0dB</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <span class="w-8 text-[10px] text-gray-400">HIGH</span>
                                    <input type="range" id="eqHigh" min="-12" max="12" value="0" step="1" class="flex-1 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer">
                                    <span class="w-6 text-[10px] text-right text-blue-500" id="valEqHigh">0dB</span>
                                </div>
                            </div>
                        </div>
                    </fieldset>

                     <fieldset class="border border-[#444] p-3 rounded-sm">
                        <legend class="text-xs px-1 text-gray-400">Input Device</legend>
                        <div class="space-y-3">
                             <div class="flex items-center justify-between">
                                <label class="w-32 text-gray-400 text-xs text-right pr-3">Sample Rate</label>
                                <select class="flex-1 bg-[#1f1f1f] border border-[#444] p-1.5 rounded text-xs outline-none">
                                    <option>44.1 kHz</option>
                                    <option selected>48 kHz</option>
                                </select>
                            </div>
                             <div class="flex items-center gap-2 mt-4"><label class="w-32 text-gray-400 text-xs text-right pr-3">Mic Device</label><select id="audioSource" class="flex-1 bg-[#1f1f1f] border border-[#444] p-1.5 rounded text-xs outline-none focus:border-[#0078d7] text-white"></select></div>
                        </div>
                    </fieldset>
                </div>

            </div>
        </div>
        <div class="bg-[#222] p-2 border-t border-[#111] flex justify-end gap-2 text-xs">
            <button onclick="document.getElementById('btnCancelSettings').click()" class="bg-[#222] hover:bg-[#333] px-4 py-1.5 rounded border border-[#444]">Cancel</button>
            <button id="btnSaveSettings" class="bg-[#0078d7] text-white hover:bg-[#006cc1] px-4 py-1.5 rounded border border-[#005a9e]">OK</button>
        </div>
    </div>
</div>
