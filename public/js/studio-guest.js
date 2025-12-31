/**
 * STUDIO GUEST (Host Side)
 * Manages Incoming WebRTC Connection from Remote Guest.
 */

const StudioGuest = {
    roomId: 'room-' + Math.floor(Math.random() * 9999),
    ws: null,
    peer: null,
    remoteStream: null,

    init() {
        console.log(`[Guest] Initialized. Room ID: ${this.roomId}`);
        // Auto connect signal as host
        this.connectSignal();
    },

    getInviteLink() {
        return `${window.location.origin}/guest/${this.roomId}`;
    },

    connectSignal() {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsUrl = `${protocol}//${window.location.hostname}:3000/join?room=${this.roomId}&role=host`;

        this.ws = new WebSocket(wsUrl);

        this.ws.onopen = () => console.log("[Guest] Host Signal Connected");

        this.ws.onmessage = (e) => {
            const data = JSON.parse(e.data);
            this.handleSignal(data);
        };

        this.ws.onclose = () => setTimeout(() => this.connectSignal(), 3000); // Auto Reconnect
    },

    async handleSignal(data) {
        if (data.type === 'offer') {
            console.log("[Guest] Received Offer from Guest");
            this.createPeer();
            await this.peer.setRemoteDescription(new RTCSessionDescription(data.sdp));
            const answer = await this.peer.createAnswer();
            await this.peer.setLocalDescription(answer);
            this.ws.send(JSON.stringify({ type: 'answer', sdp: answer }));
        } else if (data.type === 'candidate') {
            if (this.peer) await this.peer.addIceCandidate(new RTCIceCandidate(data.candidate));
        }
    },

    createPeer() {
        if (this.peer) this.peer.close();

        const config = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
        this.peer = new RTCPeerConnection(config);

        this.peer.onicecandidate = (event) => {
            if (event.candidate) {
                this.ws.send(JSON.stringify({ type: 'candidate', candidate: event.candidate }));
            }
        };

        this.peer.ontrack = (event) => {
            console.log("[Guest] Received Remote Track via WebRTC");
            const el = document.getElementById('sourceGuest');
            if (el) {
                el.srcObject = event.streams[0];
                // Auto Activate Guest Layer
                Studio.updateLayer('guest', true);
                Studio.emit('GUEST_CONNECTED');
            }
        };
    }
};

// Global Init
document.addEventListener('DOMContentLoaded', () => {
    StudioGuest.init();

    // Bind Invite Button
    const btnInvite = document.getElementById('btnInviteGuest');
    if (btnInvite) {
        btnInvite.addEventListener('click', () => {
            const link = StudioGuest.getInviteLink();
            navigator.clipboard.writeText(link).then(() => alert("Invite Link Copied!\n" + link));
        });
    }
});
