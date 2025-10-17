// src/components/About.js
import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

const About = () => {
    return (
        <Container className="my-5">
            <h1 className="text-center mb-4">About Our Italian Restaurant</h1> {/* Keyword: Italian Restaurant */}
            <Row className="align-items-center">
                <Col md={6}>
                    <Image
                        src="https://media.istockphoto.com/id/1446478827/photo/a-chef-is-cooking-in-his-restaurants-kitchen.jpg?s=612x612&w=0&k=20&c=jwKJmGErrLe2XsTWNYEEyiNicudYVA4j8jvnTiJdp58="
                        alt="Italian Restaurant Interior" // Keyword: Italian Restaurant
                        fluid
                        rounded
                    />
                </Col>
                <Col md={6}>
                    <h2>Our Story</h2>
                    <p>
                        Welcome to <strong>Restaurant Name</strong>, the best Italian restaurant in [City]. We
                        specialize in <strong>authentic Italian cuisine</strong>, crafted with love and the
                        freshest ingredients sourced from local farms.
                    </p>
                    <p>
                        Our chefs bring decades of experience, ensuring every dish is a masterpiece. From our
                        handmade pasta to our wood-fired pizzas, every bite tells a story of tradition and
                        innovation.
                    </p>
                    <p>
                        Join us for an unforgettable dining experience that celebrates the essence of Italian
                        culture and hospitality.
                    </p>
                </Col>
            </Row>
        </Container>
    );
};

export default About;