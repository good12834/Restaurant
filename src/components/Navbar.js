// src/components/Navbar.js
import React, { useContext } from 'react';
import { Navbar, Nav, Container, Button, Badge } from 'react-bootstrap';
import { FaShoppingCart, FaPhone } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const CustomNavbar = ({ setShowCart }) => {
    const { totalItems } = useContext(CartContext);

    return (
        <Navbar bg="light" expand="lg" collapseOnSelect>
            <Container>
                <Navbar.Brand as={Link} to="/">Italian Restaurant</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        <Nav.Link as={Link} to="/menu">Menu</Nav.Link>
                        <Nav.Link as={Link} to="/services">Services</Nav.Link>
                        <Nav.Link as={Link} to="/about">About Us</Nav.Link>
                        <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
                        {/* Call Button */}
                        <Button
                            variant="outline-success"
                            className="me-2"
                            href="tel:+1234567890"
                        >
                            <FaPhone /> Call Us
                        </Button>
                        {/* Cart Icon with Badge */}
                        <Button
                            variant="outline-primary"
                            onClick={() => setShowCart(true)}
                        >
                            <FaShoppingCart /> {/* Cart Icon */}
                            {totalItems > 0 && ( // Show badge only if there are items in the cart
                                <Badge bg="danger" className="ms-1">
                                    {totalItems}
                                </Badge>
                            )}
                        </Button>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default CustomNavbar;