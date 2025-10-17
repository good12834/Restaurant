import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaArrowUp } from 'react-icons/fa';


const Footer = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email) {
            alert('Please enter your email.');
            return;
        }
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 3000);
    };

    return (
        <footer className="big-dark text-white mt-7 py-4 sticky-footer">
            <Container>
                <Row>
                    {/* Restaurant Information */}
                    <Col md={4} className="mb-4">
                        <h5>Restaurant Name</h5>
                        <p>123 Main St, City, Country</p>
                        <p>Phone: +123 456 7890</p>
                        <p>Email: info@restaurant.com</p>
                    </Col>

                    {/* Opening and Closing Hours */}
                    <Col md={4} className="mb-4">
                        <h5>Opening Hours</h5>
                        <ul className="list-unstyled">
                            <li>Monday - Friday: 9 AM - 10 PM</li>
                            <li>Saturday: 10 AM - 11 PM</li>
                            <li>Sunday: 11 AM - 9 PM</li>
                        </ul>
                    </Col>

                    {/* Follow Us Section */}
                    <Col md={4} className="mb-4">
                        <h5>Follow Us</h5>
                        <div className="social-icons">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                                <FaFacebook className="me-2" size={24} />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                                <FaInstagram className="me-2" size={24} />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                                <FaTwitter className="me-2" size={24} />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                                <FaLinkedin size={24} />
                            </a>
                        </div>
                    </Col>

                    {/* Newsletter Section */}
                    <Col md={4} className="mb-4">
                        <h5>Newsletter</h5>
                        <p>Subscribe to our newsletter for updates and special offers.</p>
                        <form onSubmit={handleSubscribe} className="newsletter-form">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="form-control mb-2"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <button type="submit" className="btn btn-primary">
                                Subscribe
                            </button>
                            {subscribed && <p className="text-success mt-2">Thank you for subscribing!</p>}
                        </form>
                    </Col>

                    {/* Customer Testimonials */}
                    <Col md={4} className="mb-4">
                        <h5>What Our Customers Say</h5>
                        <div className="testimonials">
                            <blockquote className="blockquote">
                                <p className="mb-0">"Amazing food and great service! Highly recommended."</p>
                                <footer className="blockquote-footer mt-2">John Doe</footer>
                            </blockquote>
                            <blockquote className="blockquote">
                                <p className="mb-0">"The best dining experience I've ever had."</p>
                                <footer className="blockquote-footer mt-2">Jane Smith</footer>
                            </blockquote>
                        </div>
                    </Col>

                    {/* Popular Dishes */}
                    <Col md={4} className="mb-4">
                        <h5>Popular Dishes</h5>
                        <ul className="list-unstyled popular-dishes">
                            <li><a href="/menu#dish1">Grilled Salmon</a></li>
                            <li><a href="/menu#dish2">Beef Steak</a></li>
                            <li><a href="/menu#dish3">Vegetarian Pasta</a></li>
                            <li><a href="/menu#dish4">Chocolate Cake</a></li>
                        </ul>
                    </Col>

                    {/* Awards & Certifications */}
                    <Col md={4} className="mb-4">
                        <h5>Awards & Certifications</h5>
                        <div className="awards">
                            <img src="/path/to/award1.png" alt="Award 1" className="me-2" style={{ width: '50px' }} />
                            <img src="/path/to/award2.png" alt="Award 2" className="me-2" style={{ width: '50px' }} />
                            <img src="/path/to/award3.png" alt="Award 3" style={{ width: '50px' }} />
                        </div>
                    </Col>

                    {/* Live Chat */}
                    <Col md={4} className="mb-4">
                        <h5>Need Help?</h5>
                        <button className="btn btn-success live-chat-btn" onClick={() => alert('Live chat initiated!')}>
                            <i className="fas fa-comments me-2"></i>Live Chat
                        </button>
                    </Col>


                    {/* Upcoming Events */}
                    <Col md={4} className="mb-4">
                        <h5>Upcoming Events</h5>
                        <ul className="list-unstyled upcoming-events">
                            <li>October 31: Halloween Party</li>
                            <li>November 24: Thanksgiving Special</li>
                            <li>December 25: Christmas Dinner</li>
                        </ul>
                    </Col>
                    {/* Language Selector */}
                    <Col md={4} className="mb-4">
                        <h5>Language</h5>
                        <select className="form-select language-selector" aria-label="Language Selector">
                            <option value="en">English</option>
                            <option value="es">Español</option>
                            <option value="fr">Français</option>
                            <option value="de">Deutsch</option>
                        </select>
                    </Col>

                    {/* Quick Links */}
                    <Col md={4} className="mb-4">
                        <h5>Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><a href="/about" className="text-white text-decoration-none">About Us</a></li>
                            <li><a href="/menu" className="text-white text-decoration-none">Menu</a></li>
                            <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
                            <li><a href="/privacy-policy" className="text-white text-decoration-none">Privacy Policy</a></li>
                            <li><a href="/terms" className="text-white text-decoration-none">Terms & Conditions</a></li>
                        </ul>
                    </Col>
                    {/* Instagram Feed */}
                    <Col md={4} className="mb-4">
                        <h5>Follow Us on Instagram</h5>
                        <div className="instagram-feed">
                            <iframe
                                src="https://www.instagram.com/p/ABC123/embed"
                                width="100%"
                                height="300"
                                style={{ border: 0 }}
                                allowFullScreen
                            ></iframe>
                        </div>
                    </Col>

                    {/* Accessibility Options */}
                    <Col md={4} className="mb-4">
                        <h5>Accessibility</h5>
                        <div className="accessibility-options">
                            <button className="btn btn-secondary me-2" onClick={() => alert('High contrast mode activated!')}>
                                High Contrast
                            </button>
                            <button className="btn btn-secondary" onClick={() => alert('Font size increased!')}>
                                Increase Font Size
                            </button>
                        </div>
                    </Col>
                    {/* Contact Form */}
                    <Col md={4} className="mb-4">
                        <h5>Contact Us</h5>
                        <form className="contact-form">
                            <div className="mb-3">
                                <input type="text" className="form-control" placeholder="Your Name" required />
                            </div>
                            <div className="mb-3">
                                <input type="email" className="form-control" placeholder="Your Email" required />
                            </div>
                            <div className="mb-3">
                                <textarea className="form-control" placeholder="Your Message" rows="3" required></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">Send Message</button>
                        </form>
                    </Col>




                    {/* Partner Logos */}
                    <Col md={12} className="text-center mt-4">
                        <h5>Our Partners</h5>
                        <div className="partner-logos">
                            <img src="/path/to/partner1.png" alt="Partner 1" className="me-3" style={{ height: '50px' }} />
                            <img src="/path/to/partner2.png" alt="Partner 2" className="me-3" style={{ height: '50px' }} />
                            <img src="/path/to/partner3.png" alt="Partner 3" style={{ height: '50px' }} />
                        </div>
                    </Col>



                    {/* Google Maps Integration */}
                    <Col md={4} className="mb-4">
                        <h5>Our Location</h5>
                        <div className="map-container">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093747!2d144.95373531531615!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577d6eed1b07b4c!2sRestaurant%20Name!5e0!3m2!1sen!2sus!4v1633023226784!5m2!1sen!2sus"
                                width="100%"
                                height="200"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                            ></iframe>
                        </div>
                    </Col>
                </Row>

                {/* Copyright Section */}
                <Row className="mt-3">
                    <Col className="text-center">
                        <p>&copy; {new Date().getFullYear()} Restaurant Name. All rights reserved.</p>
                    </Col>
                </Row>
            </Container>

            {/* Back-to-Top Button */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="btn btn-warning back-to-top"
                aria-label="Back to top"
            >
                <FaArrowUp />
            </button>
        </footer>
    );
};

export default Footer;