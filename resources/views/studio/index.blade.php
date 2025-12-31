<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>StreamForge Studio - Professional Broadcasting</title>
    <meta name="description" content="Professional web-based broadcasting studio with multi-source mixing, remote guests, and real-time effects. Stream to YouTube, Twitch, Facebook.">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    
    <!-- External Libs -->
    <script src="https://unpkg.com/@phosphor-icons/web"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- Studio Styles -->
    <link rel="stylesheet" href="{{ asset('css/studio.css') }}">
    
    <!-- Server-Side Config (MVC) -->
    <script>
        window.studioConfig = @json($initialConfig ?? []);
    </script>
</head>
<body class="bg-[#151515] text-[#e0e0e0] font-sans overflow-hidden h-screen flex flex-col">

    <!-- HIDDEN SOURCES FOR CANVAS MIXER -->
    <div class="hidden">
        <video id="sourceCam" autoplay playsinline muted></video>
        <video id="sourceScreen" autoplay playsinline muted></video>
        <video id="sourceMedia" playsinline onended="this.currentTime=0; this.pause()"></video>
        <video id="sourceReplay" playsinline muted></video>
        <video id="sourceGuest" autoplay playsinline></video>
        <img id="sourceLogo" src="https://via.placeholder.com/150x50/ff0000/ffffff?text=LIVE+TV" crossorigin="anonymous">
    </div>

    <!-- Hidden File Input for Media Source -->
    <input type="file" id="inpMediaFile" accept="video/*" class="hidden">

    <!-- MAIN INTERFACE -->
    
    <!-- 1. Viewport (Canvas) -->
    <x-studio.viewport />

    <!-- 2. Dock (Controls & Panels) -->
    <x-studio.dock />

    <!-- 3. Modals -->
    <x-studio.settings-modal />

    <!-- LOGIC SCRIPTS -->
    <script src="{{ asset('js/studio-core.js') }}"></script>
    <script src="{{ asset('js/studio-stream.js') }}"></script>
    <script src="{{ asset('js/studio-audio.js') }}"></script>
    <script src="{{ asset('js/studio-scenes.js') }}"></script>
    <script src="{{ asset('js/studio-guest.js') }}"></script>
    <script src="{{ asset('js/studio-ui.js') }}"></script>
    <script src="{{ asset('js/layout.js') }}"></script>
    <script src="{{ asset('js/mixer.js') }}"></script>
    
</body>
</html>
