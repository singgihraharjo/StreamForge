const peerConnections = {};
const config = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] };

// NOTE: This requires a running Laravel Websockets or Pusher setup
// Dynamic Hostname for LAN testing (e.g. 192.168.x.x)
const wsHost = window.location.hostname;
const socket = new WebSocket(`ws://${wsHost}:6001/app/local_key?protocol=7&client=js&version=4.3.1&flash=false`);

const videoGrid = document.getElementById("videoGrid");
let localStream;

// 🎯 Entry Point: Called by mixer.js when "Step 1: Start Engine" is complete
window.accounceMixedStream = function (stream) {
    console.log("WebRTC: Received Mixed Stream from Studio Engine");
    localStream = stream;

    // Refresh existing connections with new tracks
    Object.values(peerConnections).forEach(pc => {
        const videoTrack = localStream.getVideoTracks()[0];
        const audioTrack = localStream.getAudioTracks()[0];
        const videoSender = pc.getSenders().find(s => s.track && s.track.kind === 'video');
        if (videoSender && videoTrack) videoSender.replaceTrack(videoTrack);
        const audioSender = pc.getSenders().find(s => s.track && s.track.kind === 'audio');
        if (audioSender && audioTrack) audioSender.replaceTrack(audioTrack);
    });
};

// 🔄 **WebSocket Handlers**
socket.onopen = () => {
    console.log("WebRTC Signaling Connected");
    // Simulate joining a room channel
    sendSignal({ type: "join", userId: "user_" + Math.floor(Math.random() * 1000) });
};

socket.onmessage = (event) => {
    // Basic JSON handling
    let data;
    try { data = JSON.parse(event.data); } catch (e) { return; }

    // Use a custom event format or Pusher format
    // For this demo, we assume a direct JSON protocol similar to before
    if (data.event === "client-signal") {
        handleSignalMessage(data.data);
    } else if (data.type) {
        handleSignalMessage(data);
    }
};

function sendSignal(data) {
    // Wrap in standard format if needed, here sending direct
    if (socket.readyState === 1) socket.send(JSON.stringify(data));
}

function handleSignalMessage(data) {
    switch (data.type) {
        case "join":
            // Another user joined, initiate call
            if (localStream) createPeerConnection(data.userId, true);
            break;
        case "offer":
            handleOffer(data);
            break;
        case "answer":
            handleAnswer(data);
            break;
        case "candidate":
            handleCandidate(data);
            break;
        case "leave":
            removeRemoteUser(data.userId);
            break;
    }
}

// 🎥 **WebRTC Connection Handling**
function createPeerConnection(userId, isInitiator = false) {
    if (peerConnections[userId]) return peerConnections[userId];

    const pc = new RTCPeerConnection(config);
    peerConnections[userId] = pc;

    pc.onicecandidate = (event) => {
        if (event.candidate) {
            sendSignal({ type: "candidate", candidate: event.candidate, userId: userId });
        }
    };

    pc.ontrack = (event) => {
        console.log("Received remote stream from", userId);
        addRemoteVideo(userId, event.streams[0]);
    };

    if (localStream) {
        localStream.getTracks().forEach(track => pc.addTrack(track, localStream));
    }

    if (isInitiator) {
        pc.createOffer().then(offer => {
            pc.setLocalDescription(offer);
            sendSignal({ type: "offer", offer: offer, userId: userId });
        });
    }

    return pc;
}

function handleOffer(data) {
    const pc = createPeerConnection(data.userId || "unknown", false);
    pc.setRemoteDescription(new RTCSessionDescription(data.offer));
    pc.createAnswer().then(answer => {
        pc.setLocalDescription(answer);
        sendSignal({ type: "answer", answer: answer, userId: data.userId });
    });
}

function handleAnswer(data) {
    const pc = peerConnections[data.userId];
    if (pc) pc.setRemoteDescription(new RTCSessionDescription(data.answer));
}

function handleCandidate(data) {
    const pc = peerConnections[data.userId];
    if (pc) pc.addIceCandidate(new RTCIceCandidate(data.candidate));
}

// 📺 **UI Helpers for Grid**
function addRemoteVideo(userId, stream) {
    // Remove placeholder
    const placeholder = videoGrid.querySelector('.text-gray-500');
    if (placeholder) placeholder.remove();

    // Check if exists
    if (document.getElementById(`video-${userId}`)) return;

    const wrapper = document.createElement('div');
    wrapper.id = `video-${userId}`;
    wrapper.className = "relative bg-black rounded overflow-hidden aspect-video border border-gray-700";

    const vid = document.createElement('video');
    vid.autoplay = true;
    vid.playsInline = true;
    vid.srcObject = stream;
    vid.className = "w-full h-full object-cover";

    const label = document.createElement('div');
    label.className = "absolute bottom-1 left-1 bg-black bg-opacity-50 text-white text-[10px] px-1 rounded";
    label.innerText = userId;

    wrapper.appendChild(vid);
    wrapper.appendChild(label);
    videoGrid.appendChild(wrapper);

    // Update grid cols based on count
    updateGridSystem();
}

function removeRemoteUser(userId) {
    const wrapper = document.getElementById(`video-${userId}`);
    if (wrapper) wrapper.remove();
    if (peerConnections[userId]) {
        peerConnections[userId].close();
        delete peerConnections[userId];
    }
    updateGridSystem();
}

function updateGridSystem() {
    const count = videoGrid.children.length;
    videoGrid.className = "flex-1 grid gap-2 overflow-y-auto bg-gray-900 rounded p-1 " +
        (count <= 1 ? "grid-cols-1" : count <= 4 ? "grid-cols-2" : "grid-cols-3");
}
