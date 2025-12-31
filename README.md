# 🎥 StreamForge Studio

**Professional Web-Based Broadcasting Studio with Remote Guest Support**

StreamForge Studio is a powerful, open-source live streaming application built with Laravel and modern web technologies. Create professional broadcasts with multi-source mixing, real-time effects, and remote guest interviews - all from your browser.

---

## ✨ Key Features

### 🎬 **Professional Video Mixing**
- **Multi-Source Compositing**: Camera, Screen Share, Media Files, Remote Guests
- **Real-Time Canvas Rendering**: 60 FPS smooth mixing at 1280x720
- **Scene Management**: Save and switch between custom layouts instantly
- **Picture-in-Picture**: Automatic PIP mode for screen sharing

### 🎙️ **Advanced Audio Processing**
- **Noise Suppression**: AI-powered vocal enhancement
- **3-Band Equalizer**: Fine-tune your audio (Bass, Mid, Treble)
- **Real-Time Monitoring**: Visual audio level meters

### 📡 **Remote Guest (WebRTC)**
- **Invite via Link**: Generate shareable links for remote participants
- **Peer-to-Peer Connection**: Low-latency video calls using WebRTC
- **Split-Screen Interview Mode**: Professional dual-camera layout
- **No Third-Party Services**: Self-hosted signaling server

### 🎨 **Broadcast Graphics**
- **Animated Lower Thirds**: Customizable text overlays with slide/pop animations
- **Logo Overlay**: Brand your stream with custom graphics
- **Replay Buffer**: Instant 10-second replay with visual badge

### 📤 **Streaming & Recording**
- **RTMP Streaming**: Direct to YouTube, Facebook, Twitch, or custom servers
- **Local Recording**: Download broadcasts as WebM files
- **Configurable Quality**: Adjustable bitrate and FPS settings

---

## 🏗️ Architecture

### Tech Stack
- **Backend**: Laravel 11 (PHP 8.2+)
- **Frontend**: Vanilla JavaScript (Modular ES6)
- **Real-Time**: Node.js WebSocket Server
- **Video Processing**: FFmpeg, HTML5 Canvas API
- **Audio**: Web Audio API
- **Communication**: WebRTC (STUN/TURN)

### Modular JavaScript Architecture
```
studio-core.js       → State Management & Event Bus (Pub/Sub)
studio-stream.js     → RTMP Streaming Logic
studio-audio.js      → Audio Processing Chain
studio-scenes.js     → Scene Switching & Media
studio-guest.js      → WebRTC Guest Management
studio-ui.js         → UI Controllers (Reactive)
mixer.js             → Canvas Rendering Engine
```

---

## 📋 Use Cases

### 1. **Solo Content Creator**
**Actor**: YouTuber, Educator, Gamer
**Goal**: Stream gameplay/tutorials with professional overlays
**Flow**:
1. Open Studio → Configure RTMP (YouTube)
2. Enable Camera + Screen Share
3. Add Lower Third with name/topic
4. Start Streaming
5. Use Replay for highlights

### 2. **Podcast Interview**
**Actor**: Podcast Host
**Goal**: Conduct remote interview with guest
**Flow**:
1. Host opens Studio
2. Click "Invite Guest" → Copy link
3. Send link to guest via WhatsApp
4. Guest opens link → Allows camera
5. Host enables "Remote Guest" layer
6. Split-screen interview goes live
7. Stream to YouTube/Facebook simultaneously

### 3. **Corporate Webinar**
**Actor**: Company Presenter
**Goal**: Present slides with professional branding
**Flow**:
1. Upload company logo
2. Share screen (PowerPoint)
3. Enable PIP camera (bottom-right)
4. Add Lower Third with presenter name
5. Stream to private RTMP server
6. Record locally for archive

### 4. **Live Event Coverage**
**Actor**: News Reporter
**Goal**: Broadcast breaking news with graphics
**Flow**:
1. Enable Camera (field reporter)
2. Add animated Lower Third ("BREAKING NEWS")
3. Switch between scenes (TALK → MEDIA)
4. Play pre-recorded video clips
5. Stream to multiple platforms

---

## 📊 Activity Diagram

### Main Broadcast Flow
```
┌─────────────┐
│   START     │
└──────┬──────┘
       │
       ▼
┌─────────────────────┐
│  Login to Studio    │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│ Grant Camera/Mic    │
│    Permissions      │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Configure Sources  │
│  (Cam/Screen/Media) │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│   Apply Graphics    │
│ (Logo/Lower Third)  │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Set RTMP Endpoint  │
│  (YouTube/Twitch)   │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Start Streaming    │
└──────┬──────────────┘
       │
       ├─────────────────┐
       │                 │
       ▼                 ▼
┌─────────────┐   ┌──────────────┐
│ Switch      │   │ Invite       │
│ Scenes      │   │ Remote Guest │
└──────┬──────┘   └──────┬───────┘
       │                 │
       │                 ▼
       │          ┌──────────────┐
       │          │ Guest Joins  │
       │          │ via WebRTC   │
       │          └──────┬───────┘
       │                 │
       └────────┬────────┘
                │
                ▼
         ┌─────────────┐
         │ Stop Stream │
         └──────┬──────┘
                │
                ▼
         ┌─────────────┐
         │  Download   │
         │  Recording  │
         └──────┬──────┘
                │
                ▼
            ┌───────┐
            │  END  │
            └───────┘
```

### Remote Guest Connection Flow
```
HOST                          SIGNAL SERVER                    GUEST
  │                                 │                            │
  │  1. Connect to /join           │                            │
  ├────────────────────────────────>│                            │
  │  (role=host, room=ABC123)      │                            │
  │                                 │                            │
  │                                 │  2. Open Invite Link       │
  │                                 │<───────────────────────────┤
  │                                 │  (role=guest, room=ABC123) │
  │                                 │                            │
  │                                 │  3. Forward Messages       │
  │<────────────────────────────────┼───────────────────────────>│
  │         WebRTC Signaling        │                            │
  │  (Offer/Answer/ICE Candidates)  │                            │
  │                                 │                            │
  │  4. Direct P2P Video Stream                                 │
  │<────────────────────────────────────────────────────────────>│
  │         (WebRTC Data Channel)                                │
  │                                 │                            │
```

---

## 🚀 Installation

### Prerequisites
- PHP 8.2+
- Composer
- Node.js 18+
- FFmpeg (for RTMP streaming)

### Setup Steps

1. **Clone Repository**
```bash
git clone https://github.com/yourusername/streamforge-studio.git
cd streamforge-studio
```

2. **Install Dependencies**
```bash
composer install
npm install
```

3. **Environment Configuration**
```bash
cp .env.example .env
php artisan key:generate
```

4. **Database Setup**
```bash
php artisan migrate
```

5. **Download FFmpeg** (Windows)
   - Download from [ffmpeg.org](https://ffmpeg.org/download.html)
   - Extract to `ffmpeg_bin/` folder in project root

6. **Start Services**
```bash
# Terminal 1: Laravel
php artisan serve

# Terminal 2: Node.js Signal Server
node rtmp-server.js

# Terminal 3: Asset Compilation
npm run dev
```

7. **Access Application**
   - Open browser: `http://127.0.0.1:8000`
   - Register account
   - Navigate to `/studio`

---

## ⚙️ Configuration

### RTMP Streaming Setup

#### YouTube Live
1. Go to YouTube Studio → Go Live
2. Copy **Stream URL**: `rtmp://a.rtmp.youtube.com/live2`
3. Copy **Stream Key**: `xxxx-xxxx-xxxx-xxxx`
4. Paste in Studio Settings

#### Facebook Live
- Server: `rtmps://live-api-s.facebook.com:443/rtmp/`
- Key: Get from Facebook Live Producer

#### Twitch
- Server: `rtmp://live.twitch.tv/app/`
- Key: Get from Twitch Dashboard

### Audio Settings
- **Noise Suppression**: Toggle in Sources panel
- **EQ Bands**: Adjust Bass (-12 to +12 dB), Mid, Treble

### Video Quality
- **Resolution**: 1280x720 (720p)
- **FPS**: 30 (configurable in Settings)
- **Bitrate**: 2500 kbps (adjustable)

---

## 🎯 Roadmap

- [ ] Multi-bitrate streaming (adaptive)
- [ ] Virtual backgrounds (AI segmentation)
- [ ] Live speech-to-text captions
- [ ] Multi-platform simultaneous streaming
- [ ] Cloud recording storage
- [ ] Mobile app (React Native)
- [ ] Electron desktop app (Windows/Mac/Linux)

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

---

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file.

---

## 🙏 Acknowledgments

- **Laravel** - Web framework
- **FFmpeg** - Video processing
- **WebRTC** - Real-time communication
- **Phosphor Icons** - UI icons

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/streamforge-studio/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/streamforge-studio/discussions)
- **Email**: support@streamforge.studio

---

**Made with ❤️ by [Your Name]**
