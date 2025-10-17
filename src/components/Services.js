import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Services = () => {
    const [showBookingModal, setShowBookingModal] = useState(false);

    const handleBookNow = () => {
        setShowBookingModal(true);
    };

    const handleSubmitBooking = () => {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;

        if (!name || !email || !date || !time) {
            alert('Please fill out all fields.');
            return;
        }

        alert('Booking submitted!');
        setShowBookingModal(false); // Close the modal after submission
    };

    const services = [
        {
            title: "Online Booking",
            description: "Reserve a table for dine-in.",
            buttonText: "Book Now",
            onClick: handleBookNow,
        },
        {
            title: "Catering",
            description: "Book our catering services for your events.",
            buttonText: "Book Catering",
            onClick: handleBookNow,
        },
        {
            title: "Special Offers",
            description: "Check out our exclusive deals and discounts.",
            buttonText: "View Offers",
            onClick: () => alert('Redirect to offers page'),
        },
    ];

    return (
        <Container className="my-5 bg-dark text-light">
            <h2 className="text-center mb-4">Choose Your Service</h2>
            <Row>
                {services.map((service, index) => (
                    <Col md={4} className="mb-4" key={index}>
                        <Card className="text-center ">
                            <Card.Body>
                                <Card.Title>{service.title}</Card.Title>
                                <Card.Text>{service.description}</Card.Text>
                                <Button variant="primary" onClick={service.onClick} aria-label={service.buttonText}>
                                    {service.buttonText}
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
            <Row className="mt-5  p-5 text-center">
                <h3>Ready to Book Your Next Event?</h3>
                <p>Contact us today for the best dining experience!</p>
                <Button as={Link} to="/contact" variant="primary">
                    CONTACT
                </Button>
            </Row>
            <Modal show={showBookingModal} onHide={() => setShowBookingModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Book a Table</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form>
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">Name</label>
                            <input type="text" className="form-control" id="name" required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input type="email" className="form-control" id="email" required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="date" className="form-label">Date</label>
                            <input type="date" className="form-control" id="date" required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="time" className="form-label">Time</label>
                            <input type="time" className="form-control" id="time" required />
                        </div>
                    </form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowBookingModal(false)}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleSubmitBooking}>
                        Submit Booking
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
};

export default Services;

