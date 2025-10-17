// src/components/Events.js
import React from 'react';
import { Card, Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom'; // Import Link

const Events = () => {
    const events = [
        {
            id: 1,
            title: 'Live Music Night',
            description: '.',
            image: 'https://thevirtuesgolfclub.com/wp-content/uploads/2021/07/Copy-of-virtues-Live-Music-Dinner-86-1.png',
        },
        {
            id: 2,
            title: 'Wine Tasting',
            description: 'Join us for a wine tasting event this weekend..',
            image: 'https://discovercaliforniawines.com/wp-content/uploads/2022/11/experiences-header-banner.jpg',
        },
        {
            id: 3,
            title: 'Cooking Class',
            description: 'Learn to cook like a pro with our chef.',
            image: 'https://www.lacucinaatthemarket.com/uploads/9/4/8/7/9487804/cooking-class-in-philadelphia_orig.webp',
        },
    ];

    return (
        <Container className="my-5">
            <h2 className="text-center mb-4">Upcoming Events</h2>
            <Row>
                {events.map((event) => (
                    <Col key={event.id} md={4} className="mb-4">
                        <Card>
                            <Card.Img variant="top" src={event.image} />
                            <Card.Body>
                                <Card.Title>{event.title}</Card.Title>
                                <Card.Text>{event.description}</Card.Text>
                                <Button as={Link} to="/menu" variant="primary">
                                    View Menu
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default Events;