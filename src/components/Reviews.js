// src/components/Reviews.js
import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

const Reviews = () => {
    const [reviews, setReviews] = useState([]);
    const [newReview, setNewReview] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newReview.trim()) {
            setReviews([...reviews, { id: reviews.length + 1, text: newReview }]);
            setNewReview('');
        }
    };

    return (
        <Container className="my-5">
            <h2 className="text-center mb-4">Customer Reviews</h2>
            <Row>
                <Col md={8} className="mx-auto">
                    {/* Review Form */}
                    <Card className="mb-4">
                        <Card.Body>
                            <Form onSubmit={handleSubmit}>
                                <Form.Group controlId="reviewText">
                                    <Form.Label>Write a Review</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        value={newReview}
                                        onChange={(e) => setNewReview(e.target.value)}
                                        placeholder="Share your experience..."
                                    />
                                </Form.Group>
                                <Button variant="primary" type="submit" className="mt-3">
                                    Submit Review
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>

                    {/* Display Reviews */}
                    {reviews.map((review) => (
                        <Card key={review.id} className="mb-3">
                            <Card.Body>
                                <Card.Text>{review.text}</Card.Text>
                            </Card.Body>
                        </Card>
                    ))}
                </Col>
            </Row>
        </Container>
    );
};

export default Reviews;