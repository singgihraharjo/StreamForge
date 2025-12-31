<div class="viewport-area">
    <canvas id="mixerCanvas" width="1280" height="720"></canvas>
    <div class="absolute top-0 left-0 w-full p-2 flex justify-between pointer-events-none z-10">
        <div class="flex gap-2">
                <div class="bg-black/60 backdrop-blur text-gray-300 px-2 py-1 text-[10px] font-mono rounded border border-white/10">
                CPU: <span class="text-green-400 font-bold">2.4%</span>
            </div>
                <div class="bg-black/60 backdrop-blur text-gray-300 px-2 py-1 text-[10px] font-mono rounded border border-white/10">
                FPS: <span class="text-blue-400 font-bold">30.00</span>
            </div>
        </div>
        <div id="liveBadge" class="hidden bg-red-600 text-white px-3 py-1 text-[11px] uppercase font-bold rounded shadow-lg animate-pulse flex items-center gap-2">
            <i class="ph-fill ph-broadcast"></i> LIVE
        </div>
    </div>
</div>
