// src/components/Careers.js
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Careers = () => {
    const jobOpenings = [
        {
            id: 1,
            title: 'Chef',
            description: 'We are looking for an experienced chef to join our team.',
        },
        {
            id: 2,
            title: 'Waiter/Waitress',
            description: 'Friendly and energetic individuals wanted for front-of-house roles.',
        },
        {
            id: 3,
            title: 'Kitchen Staff',
            description: 'Join our kitchen team and help us create delicious dishes.',
        },
    ];

    return (
        <Container className="my-5">
            <h2 className="text-center mb-4">Join Our Team</h2>
            <Row>
                {jobOpenings.map((job) => (
                    <Col key={job.id} md={4} className="mb-4">
                        <Card>
                            <Card.Body>
                                <Card.Title>{job.title}</Card.Title>
                                <Card.Text>{job.description}</Card.Text>
                                <Button variant="primary">Apply Now</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default Careers;