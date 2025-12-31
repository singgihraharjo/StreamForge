<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Guest Room - Access</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/@phosphor-icons/web"></script>
</head>
<body class="bg-gray-900 text-white flex flex-col items-center justify-center h-screen">

    <div class="w-full max-w-md p-6 bg-gray-800 rounded-lg shadow-xl text-center">
        <h1 class="text-2xl font-bold mb-2">Join Broadcast</h1>
        <p class="text-gray-400 mb-6">You are invited as a Remote Guest.</p>

        <!-- Preview -->
        <div class="aspect-video bg-black rounded-lg mb-4 overflow-hidden relative">
            <video id="localScan" autoplay playsinline muted class="w-full h-full object-cover transform scale-x-[-1]"></video>
            <div id="statusBadge" class="absolute top-2 right-2 px-2 py-1 bg-red-600 rounded text-xs font-bold hidden">LIVE</div>
        </div>

        <!-- Controls -->
        <div class="flex justify-center gap-4 mb-6">
            <button id="btnCam" class="p-3 bg-gray-700 hover:bg-gray-600 rounded-full"><i class="ph-bold ph-video-camera"></i></button>
            <button id="btnMic" class="p-3 bg-gray-700 hover:bg-gray-600 rounded-full"><i class="ph-bold ph-microphone"></i></button>
        </div>

        <button id="btnJoin" class="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded font-bold text-lg">
            Join Studio
        </button>
        
        <div id="log" class="mt-4 text-xs text-gray-500 font-mono text-left h-20 overflow-y-auto bg-black/20 p-2 rounded"></div>
    </div>

    <script>
        const roomId = "{{ $roomId }}"; // From Laravel
        const role = 'guest';
        
        const videoEl = document.getElementById('localScan');
        const btnJoin = document.getElementById('btnJoin');
        const logBox = document.getElementById('log');
        
        let localStream;
        let ws;
        let peer;
        
        function log(msg) {
            logBox.innerText += `> ${msg}\n`;
            logBox.scrollTop = logBox.scrollHeight;
        }

        // 1. Get Camera
        async function initCam() {
            try {
                localStream = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 }, audio: true });
                videoEl.srcObject = localStream;
                log("Camera ready.");
            } catch(e) {
                log("Camera Error: " + e.message);
                alert("Camera access required!");
            }
        }
        initCam();

        // 2. Connect
        btnJoin.addEventListener('click', () => {
            if(!localStream) return alert("Camera not ready");
            
            btnJoin.disabled = true;
            btnJoin.innerText = "Connecting...";
            
            // WS Connection
            const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
            const wsUrl = `${protocol}//${window.location.hostname}:3000/join?room=${roomId}&role=${role}`;
            
            ws = new WebSocket(wsUrl);
            
            ws.onopen = () => {
                log("Connected to Signal Server");
                startWebRTC();
            };
            
            ws.onmessage = (e) => handleSignal(JSON.parse(e.data));
            
            ws.onclose = () => {
                 log("Disconnected");
                 btnJoin.disabled = false;
                 btnJoin.innerText = "Rejoin";
            };
        });
        
        // 3. WebRTC Logic
        function startWebRTC() {
            log("Starting P2P...");
            
            const config = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
            peer = new RTCPeerConnection(config);
            
            // Add Tracks
            localStream.getTracks().forEach(track => peer.addTrack(track, localStream));
            
            // ICE Candidates
            peer.onicecandidate = (event) => {
                if (event.candidate) {
                    ws.send(JSON.stringify({ type: 'candidate', candidate: event.candidate }));
                }
            };
            
            // If we are guest, we WAIT for Offer usually? 
            // Or we can send Offer. Let's make GUEST send OFFER to Host for simplicity (Host is always passive listener).
            
            createOffer();
        }
        
        async function createOffer() {
            log("Creating Offer...");
            const offer = await peer.createOffer();
            await peer.setLocalDescription(offer);
            ws.send(JSON.stringify({ type: 'offer', sdp: offer }));
        }
        
        async function handleSignal(data) {
            if (!peer) return;

            if (data.type === 'answer') {
                log("Received Answer");
                await peer.setRemoteDescription(new RTCSessionDescription(data.sdp));
                document.getElementById('statusBadge').classList.remove('hidden');
                btnJoin.innerText = "ON AIR";
                btnJoin.classList.replace('bg-blue-600', 'bg-red-600');
            } else if (data.type === 'candidate') {
                await peer.addIceCandidate(new RTCIceCandidate(data.candidate));
            }
        }
    </script>
</body>
</html>
