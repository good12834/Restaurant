// src/components/Testimonials.js
import React from 'react';
import { Card, Container, Row, Col } from 'react-bootstrap';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            name: 'John Doe',
            comment: 'The food was amazing! Highly recommended.',
            image: 'https://images.pexels.com/photos/874158/pexels-photo-874158.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        },
        {
            id: 2,
            name: 'Jane Smith',
            comment: 'Great ambiance and excellent service.',
            image: 'https://media.istockphoto.com/id/2183118179/photo/portrait-of-businessman-wearing-sunglasses-in-city.jpg?s=612x612&w=0&k=20&c=RBai1mDT0VneH2xxWfHA1tOmZdXEu3UhJXn_oJf9gn0=',
        },
        {
            id: 3,
            name: 'Mike Johnson',
            comment: 'Best restaurant in town. Will visit again!',
            image: 'https://media.istockphoto.com/id/1222037943/photo/smiling-businessman-walking-by-building-in-city.jpg?s=612x612&w=0&k=20&c=nyHx9umLu2Xg8MnM47WQ5oPLsQKfP_AmpzCrRR929dA=',
        },
    ];

    return (
        <Container className="my-5">
            <h2 className="text-center mb-4">What Our Customers Say</h2>
            <Row>
                {testimonials.map((testimonial) => (
                    <Col key={testimonial.id} md={4} className="mb-4">
                        <Card className="text-center">
                            <Card.Img
                                variant="top"
                                src={testimonial.image}
                                className="rounded-circle mx-auto mt-3"
                                style={{ width: '100px', height: '100px' }}
                            />
                            <Card.Body>
                                <Card.Title>{testimonial.name}</Card.Title>
                                <Card.Text>{testimonial.comment}</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default Testimonials;