// src/components/Contact.js
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Contact = () => {
    return (
        <Container className="my-5">
            <h2 className="text-center mb-4">Contact Us</h2>
            <Row>
                <Col md={6}>
                    <p><strong>Address:</strong> 123 Main St, City, Country</p>
                    <p><strong>Phone:</strong> +123 456 7890</p>
                    <p><strong>Email:</strong> info@restaurant.com</p>
                </Col>
                <Col md={6}>
                    {/* Google Maps Widget */}
                    <div className="ratio ratio-16x9">
                        <iframe
                            title="Restaurant Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093747!2d144.95373531531615!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577d6a32f4c0bb!2sRestaurant%20Name!5e0!3m2!1sen!2sus!4v1622549404251!5m2!1sen!2sus"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                        ></iframe>
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default Contact;