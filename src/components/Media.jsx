import React, { useEffect } from 'react';
import './Media.css';

const youtubeVideos = [
    { id: 1, videoId: 'Nl1mKRSc-ZU', title: 'Mazen Schools Video 1' },
    { id: 2, videoId: '4vAFfyCzqvg', title: 'Mazen Schools Video 2' },
    { id: 3, videoId: 'LGx_XO59k4w', title: 'Mazen Schools Video 3' },
    { id: 4, videoId: 'S5QSB8StSVs', title: 'Mazen Schools Video 4' },
    { id: 5, videoId: 'qbxpqdwhpJg', title: 'Mazen Schools Video 5' },
    { id: 6, videoId: 'FVvNxtC2zZQ', title: 'Mazen Schools Video 6' }
];

const Media = () => {
    useEffect(() => {
        // Scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.2 });

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });

        // Load Instagram embed script
        if (window.instgrm) {
            window.instgrm.Embeds.process();
        } else {
            const script = document.createElement('script');
            script.src = '//www.instagram.com/embed.js';
            script.async = true;
            document.body.appendChild(script);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div className="media-page">
            {/* Media Hero */}
            <div className="media-hero">
                <div className="media-hero-content">
                    <h1>Stay Connected</h1>
                    <p>Follow our journey through videos, photos, and updates from the Mazen Schools community</p>
                </div>
            </div>

            <div className="container">
                {/* YouTube Section */}
                <section className="media-section animate-on-scroll">
                    <div className="section-header">
                        <div className="platform-badge youtube">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            </svg>
                            YouTube
                        </div>
                        <h2>Latest Videos</h2>
                        <p>Watch our latest educational content and campus highlights</p>
                    </div>
                    <div className="video-grid">
                        {youtubeVideos.map((video) => (
                            <div key={video.id} className="video-card">
                                <div className="video-wrapper">
                                    <iframe
                                        src={`https://www.youtube.com/embed/${video.videoId}`}
                                        title={video.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                                <div className="video-info">
                                    <h4>{video.title}</h4>
                                </div>
                            </div>
                        ))}
                    </div>
                    <a href="https://www.youtube.com/@mazenschools" target="_blank" rel="noopener noreferrer" className="platform-link">
                        Visit Our YouTube Channel →
                    </a>
                </section>

                {/* Facebook Section */}
                <section className="media-section animate-on-scroll">
                    <div className="section-header">
                        <div className="platform-badge facebook">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                            Facebook
                        </div>
                        <h2>Facebook Updates</h2>
                        <p>Stay updated with our latest posts and announcements</p>
                    </div>
                    <div className="social-posts-grid">
                        <iframe
                            src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FMazenSchools%2Fposts%2Fpfbid0qvWrTVuoYSgb1UPWVrjVzXa8e253zfLmFbKgsUcmMX6gWNp3LSnhboxJneftwmxMl&show_text=true&width=500"
                            width="500"
                            height="718"
                            style={{ border: 'none', overflow: 'hidden' }}
                            scrolling="no"
                            frameBorder="0"
                            allowFullScreen={true}
                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        ></iframe>
                        <iframe
                            src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FMazenSchools%2Fposts%2Fpfbid0s9cQfSF5ur2daKxRyRabfVrEHRdkS4KEfaN5P6JK1W4E8yw1SAAGQGpprNboHdyul&show_text=true&width=500"
                            width="500"
                            height="250"
                            style={{ border: 'none', overflow: 'hidden' }}
                            scrolling="no"
                            frameBorder="0"
                            allowFullScreen={true}
                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        ></iframe>
                        <iframe
                            src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FMazenSchools%2Fposts%2Fpfbid0rar8PQBbZYHjBAvR96Le4b1UrYJAhuU4XU8FQdANdaXJn5DV6DHeun8DBkP38m7Ll&show_text=true&width=500"
                            width="500"
                            height="812"
                            style={{ border: 'none', overflow: 'hidden' }}
                            scrolling="no"
                            frameBorder="0"
                            allowFullScreen={true}
                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        ></iframe>
                    </div>
                    <a href="https://www.facebook.com/MazenSchools" target="_blank" rel="noopener noreferrer" className="platform-link">
                        Follow Us on Facebook →
                    </a>
                </section>

                {/* Instagram Section */}
                <section className="media-section animate-on-scroll">
                    <div className="section-header">
                        <div className="platform-badge instagram">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                            Instagram
                        </div>
                        <h2>Instagram Feed</h2>
                        <p>Explore our vibrant campus life through photos</p>
                    </div>
                    <div className="social-posts-grid instagram-grid">
                        <blockquote className="instagram-media" data-instgrm-captioned data-instgrm-permalink="https://www.instagram.com/reel/DQWj01tCGN_/" data-instgrm-version="14"></blockquote>
                        <blockquote className="instagram-media" data-instgrm-captioned data-instgrm-permalink="https://www.instagram.com/reel/DQdzYw4DdaZ/" data-instgrm-version="14"></blockquote>
                        <blockquote className="instagram-media" data-instgrm-captioned data-instgrm-permalink="https://www.instagram.com/reel/DQMmJg7iTld/" data-instgrm-version="14"></blockquote>
                    </div>
                    <a href="https://www.instagram.com/mazenschools" target="_blank" rel="noopener noreferrer" className="platform-link">
                        Follow Us on Instagram →
                    </a>
                </section>
            </div>
        </div>
    );
};

export default Media;
