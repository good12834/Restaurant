// src/components/ChefSpecial.js
import React from 'react';
import { Card, Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom'; // Import Link

const ChefSpecial = () => {
    const dishes = [
        {
            id: 1,
            name: 'Grilled Salmon',
            description: 'Freshly grilled salmon with herbs.',
            image: 'https://www.cookingclassy.com/wp-content/uploads/2018/05/grilled-lemon-herb-salmon-7-480x270.jpg',
        },
        {
            id: 2,
            name: 'Beef Steak',
            description: 'Juicy beef steak with mashed potatoes.',
            image: 'https://images.stockcake.com/public/a/6/a/a6a5b67f-1d0d-4a2d-bde7-bdb74ec2f0e3_large/juicy-grilled-steak-stockcake.jpg',
        },
        {
            id: 3,
            name: 'Vegetarian Pasta',
            description: 'Creamy pasta with fresh vegetables.',
            image: 'https://veronikaskitchen.com/wp-content/uploads/2022/05/Creamy-Vegetable-Pasta-2435-480x270.jpg',
        },
    ];

    return (
        <Container className="my-5">
            <h2 className="text-center mb-4">Chef's Special</h2>
            <Row>
                {dishes.map((dish) => (
                    <Col key={dish.id} md={4} className="mb-4">
                        <Card>
                            <Card.Img variant="top" src={dish.image} />
                            <Card.Body>
                                <Card.Title>{dish.name}</Card.Title>
                                <Card.Text>{dish.description}</Card.Text>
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

export default ChefSpecial;