// src/components/Cart.js
import React, { useContext } from 'react';
import { Offcanvas, Button, ListGroup, Badge, Form, Image } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';

const Cart = ({ showCart, setShowCart }) => {
    const {
        cart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
    } = useContext(CartContext);

    const handleClose = () => setShowCart(false);

    return (
        <>
            <Offcanvas show={showCart} onHide={handleClose} placement="end">
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title>Your Cart</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    {cart.length === 0 ? (
                        <p>Your cart is empty.</p>
                    ) : (
                        <>
                            <ListGroup>
                                {cart.map((item) => (
                                    <ListGroup.Item key={item.id}>
                                        <div className="d-flex align-items-center">
                                            {/* Item Image */}
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                rounded
                                                style={{ width: '80px', height: '80px', marginRight: '1rem' }}
                                            />
                                            <div className="flex-grow-1">
                                                <h6>{item.name}</h6>
                                                <p>${item.price}</p>
                                                <Form.Control
                                                    type="number"
                                                    value={item.quantity}
                                                    min="1"
                                                    onChange={(e) =>
                                                        updateQuantity(item.id, parseInt(e.target.value))
                                                    }
                                                    style={{ width: '70px' }}
                                                />
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="mt-2"
                                                >
                                                    Remove
                                                </Button>
                                            </div>
                                        </div>
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                            <div className="mt-3">
                                <h5>Total: ${totalPrice.toFixed(2)}</h5>
                                <Button variant="danger" onClick={clearCart}>
                                    Clear Cart
                                </Button>
                            </div>
                        </>
                    )}
                </Offcanvas.Body>
            </Offcanvas>
        </>
    );
};

export default Cart;