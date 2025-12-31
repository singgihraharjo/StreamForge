<div id="webrtc-controls">
    <button id="muteAudio">🔇 Mute</button>
    <button id="toggleVideo">📹 Matikan Kamera</button>
    <button id="shareScreen">🖥️ Share Screen</button>
    <button id="endCall">🔴 Keluar</button>
</div>
<video id="localVideo" autoplay playsinline></video>
<video id="remoteVideo" autoplay playsinline></video>

<style>
    #webrtc-controls {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: 10px;
    }
    button {
        padding: 10px;
        cursor: pointer;
    }
</style>