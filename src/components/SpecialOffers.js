// src/components/SpecialOffers.js
import React from 'react';
import { Card, Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom'; // Import Link

const SpecialOffers = () => {
    const offers = [
        {
            id: 1,
            title: 'Weekend Brunch',
            description: 'Enjoy our special weekend brunch menu.',
            image: 'https://images1.ynet.co.il/PicServer5/2017/07/06/7892623/78926110990100980652no.jpg',
        },
        {
            id: 2,
            title: 'Family Dinner',
            description: 'Get 20% off on family dinners.',
            image: 'https://momsdinner.net/wp-content/uploads/2022/07/Meals-for-Large-Group-on-Vacation-1.jpg',
        },
        {
            id: 3,
            title: 'Happy Hour',
            description: '50% off on selected drinks from 4 PM to 6 PM.',
            image: 'https://www.spoton.com/blog/content/images/2023/08/What-is-Happy-Hour--And-How-to-Successfully-Offer-Deals-in-Restaurants---Bars..jpeg',
        },
    ];

    return (
        <Container className="my-5">
            <h2 className="text-center mb-4">Special Offers</h2>
            <Row>
                {offers.map((offer) => (
                    <Col key={offer.id} md={4} className="mb-4">
                        <Card>
                            <Card.Img variant="top" src={offer.image} />
                            <Card.Body>
                                <Card.Title>{offer.title}</Card.Title>
                                <Card.Text>{offer.description}</Card.Text>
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

export default SpecialOffers;