import { useState } from 'react'
import './MediaShowcase.css'

const VIDEOS = [
    {
        id: 'vision',
        tab: '🎥 AI Blackspot & Flood Vision',
        title: 'AI Dashcam Pothole, Underpass Flood & Corridor Detection',
        src: './videos/ai-blackspot-detection.mp4',
        poster: './images/blackspot-detection.jpg',
        module: 'Computer Vision + MongoDB Alerts',
        description:
            'Simulated real-time road safety telemetry stream demonstrating pothole cluster detection, monsoon underpass water-depth monitoring (24 cm alert), and automated safe-corridor rerouting around Silk Board Junction.'
    },
    {
        id: 'telemetry',
        tab: '🛰️ Bengaluru Corridor Telemetry',
        title: 'Greater Bengaluru Multi-Junction Neural Risk Feed',
        src: './videos/saferoute-telemetry-hero.mp4',
        poster: './images/hero-city-telemetry.jpg',
        module: 'Urban Telematics Engine',
        description:
            'City-wide aerial corridor monitoring tracking high-density flyover interchanges, green low-risk commuter lanes, and pulsing accident blackspot clusters across 55+ mapped Bengaluru localities.'
    }
]

const GALLERY_IMAGES = [
    {
        id: 'flyover',
        src: './images/hero-city-telemetry.jpg',
        badge: 'URBAN TELEMETRY',
        title: 'Bengaluru Interchange Risk Radar',
        caption: 'Aerial monitoring of multi-level highway flyovers highlighting safe cyan lanes and red collision hotspot rings.'
    },
    {
        id: 'dashcam',
        src: './images/blackspot-detection.jpg',
        badge: 'COMPUTER VISION',
        title: 'AI Dashcam Pothole & Hazard HUD',
        caption: 'Edge-vision bounding boxes detect road surface damage, lane drift, and nearby vehicles for proactive driver alerts.'
    },
    {
        id: 'flood',
        src: './images/monsoon-flood-radar.jpg',
        badge: 'MONSOON RADAR',
        title: 'Underpass Waterlogging Telemetry',
        caption: 'Automated flood-depth warning visualization for vulnerable Bengaluru underpasses like Panathur, Bellandur, and KR Circle.'
    },
    {
        id: 'corridor',
        src: './images/safe-corridor-nav.jpg',
        badge: 'SAFE ROUTING',
        title: 'Risk-Weighted Corridor Selection',
        caption: 'Shifts urban navigation from fastest time to safest route by routing commuters cleanly around red accident blackspots.'
    }
]

function MediaShowcase() {
    const [activeVideoId, setActiveVideoId] = useState('vision')
    const [lightboxImage, setLightboxImage] = useState(null)

    const currentVideo = VIDEOS.find(v => v.id === activeVideoId) || VIDEOS[0]

    return (
        <section id="vision-showcase" className="section media-showcase-section">
            <div className="container">
                <div className="media-header">
                    <div>
                        <p className="section-label" style={{ color: '#06b6d4' }}>AI VISION &amp; TELEMETRY MEDIA</p>
                        <h2 className="section-title">Project Simulation &amp; Visual Gallery</h2>
                        <p className="section-subtitle">
                            Explore real-time AI blackspot detection feeds, monsoon underpass flood radar, and safe corridor routing visuals.
                        </p>
                    </div>

                    <div className="video-tab-group" role="tablist" aria-label="Telemetry Video Feeds">
                        {VIDEOS.map(video => (
                            <button
                                key={video.id}
                                type="button"
                                role="tab"
                                aria-selected={activeVideoId === video.id}
                                className={`video-tab-btn ${activeVideoId === video.id ? 'active' : ''}`}
                                onClick={() => setActiveVideoId(video.id)}
                            >
                                {video.tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Featured Video Player */}
                <div className="card video-feature-card">
                    <div className="video-player-wrap">
                        <div className="video-live-pill">
                            <span className="live-dot"></span>
                            LIVE FEED • {currentVideo.module}
                        </div>
                        <video
                            key={currentVideo.src}
                            className="showcase-video"
                            controls
                            autoPlay
                            loop
                            muted
                            playsInline
                            poster={currentVideo.poster}
                        >
                            <source src={currentVideo.src} type="video/mp4" />
                            Your browser does not support HTML5 video playback.
                        </video>
                    </div>

                    <div className="video-meta-bar">
                        <div>
                            <h3 className="video-meta-title">{currentVideo.title}</h3>
                            <p className="video-meta-desc">{currentVideo.description}</p>
                        </div>
                    </div>
                </div>

                {/* Visual Field Gallery */}
                <div className="gallery-grid">
                    {GALLERY_IMAGES.map(item => (
                        <button
                            key={item.id}
                            type="button"
                            className="card gallery-card"
                            onClick={() => setLightboxImage(item)}
                        >
                            <div className="gallery-thumb-wrap">
                                <img src={item.src} alt={item.title} className="gallery-thumb" loading="lazy" />
                                <span className="gallery-badge">{item.badge}</span>
                                <span className="gallery-zoom-hint">🔍 View</span>
                            </div>
                            <div className="gallery-body">
                                <h3 className="gallery-title">{item.title}</h3>
                                <p className="gallery-caption">{item.caption}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {lightboxImage && (
                <div
                    className="media-lightbox-backdrop"
                    onClick={() => setLightboxImage(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightboxImage.title}
                >
                    <div className="media-lightbox-dialog" onClick={e => e.stopPropagation()}>
                        <button
                            type="button"
                            className="lightbox-close-btn"
                            onClick={() => setLightboxImage(null)}
                            aria-label="Close image preview"
                        >
                            ✕
                        </button>
                        <img src={lightboxImage.src} alt={lightboxImage.title} className="lightbox-img" />
                        <div className="lightbox-caption-bar">
                            <span className="gallery-badge">{lightboxImage.badge}</span>
                            <h3>{lightboxImage.title}</h3>
                            <p>{lightboxImage.caption}</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default MediaShowcase
