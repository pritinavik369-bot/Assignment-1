import React, { useState, useEffect } from 'react';
import api from '../api';

function Home() {
    const [content, setContent] = useState({});

    useEffect(() => {
        fetchContent();
    }, []);

    const fetchContent = async () => {
        try {
            const response = await api.get('/api/content');
            const data = response.data.data.reduce((acc, curr) => {
                acc[curr.section] = curr.value;
                return acc;
            }, {});
            setContent(data);
        } catch (error) {
            console.error('Error fetching content:', error);
        }
    };

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1>{content.hero_title || 'Welcome to Megaplex Prime'}</h1>
                    <p>{content.hero_subtitle || 'Luxurious Living Redefined'}</p>
                    <button className="cta-button">Explore More</button>
                </div>
            </section>

            {/* Overview Section */}
            <section className="overview">
                <div className="container">
                    <h2>Project Overview</h2>
                    <p>{content.project_overview || '...'}</p>
                </div>
            </section>

            {/* Amenities Section */}
            <section className="amenities">
                <div className="container">
                    <h2>{content.amenities_title || 'Amenities'}</h2>
                    <div className="amenities-grid">
                        <div className="amenity-card">
                            <h3>{content.amenity_1_title || 'Gym'}</h3>
                            <p>{content.amenity_1_desc || 'State of the art fitness center'}</p>
                        </div>
                        <div className="amenity-card">
                            <h3>{content.amenity_2_title || 'Pool'}</h3>
                            <p>{content.amenity_2_desc || 'Infinity pool with stunning views'}</p>
                        </div>
                        <div className="amenity-card">
                            <h3>{content.amenity_3_title || 'Gardens'}</h3>
                            <p>{content.amenity_3_desc || 'Lush green landscapes'}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Nearby Connectivity Section */}
            <section className="connectivity" style={{ padding: '4rem 2rem', background: '#fff' }}>
                <div className="container">
                    <h2>{content.connectivity_title || 'Connectivity'}</h2>
                    <p>{content.connectivity_desc || 'Connectivity details...'}</p>
                </div>
            </section>

            {/* Construction Updates Section */}
            <section className="construction-updates" style={{ padding: '4rem 2rem', background: '#f8f9fa' }}>
                <div className="container">
                    <h2>{content.construction_updates_title || 'Construction Updates'}</h2>
                    <p>{content.construction_updates_desc || 'Updates coming soon...'}</p>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="faq" style={{ padding: '4rem 2rem' }}>
                <div className="container">
                    <h2>{content.faq_title || 'FAQ'}</h2>
                    <div className="faq-item">
                        <h3>{content.faq_1_q || 'Question 1?'}</h3>
                        <p>{content.faq_1_a || 'Answer 1.'}</p>
                    </div>
                </div>
            </section>

            {/* About Us Section */}
            <section className="about-us">
                <div className="container">
                    <h2>About Us</h2>
                    <p>{content.about_us || 'We are dedicated to...'}</p>
                </div>
            </section>

            {/* Contact Section */}
            <footer className="footer">
                <div className="container">
                    <h2>Contact Us</h2>
                    <p>Email: {content.contact_email || 'info@megaplexprime.com'}</p>
                </div>
            </footer>
        </div>
    );
}

export default Home;
