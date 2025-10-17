// src/components/Menu.js
import React, { useState, useEffect, useContext } from 'react'; // Add useContext here
import { Card, Container, Row, Col, Button, ButtonGroup } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom'; // Import useSearchParams
import { CartContext } from '../context/CartContext';

const Menu = () => {
    const { addToCart } = useContext(CartContext); // Access the addToCart function from CartContext

    // Menu items with categories
    const menuItems = [
        {
            id: 1,
            name: 'Pizza',
            description: 'Delicious pizza with fresh ingredients.',
            price: 10,
            image: 'https://static.vecteezy.com/system/resources/previews/053/487/946/non_2x/delicious-pizza-with-fresh-ingredients-and-herbs-photo.jpeg',
            category: 'Main Courses',
        },
        {
            id: 2,
            name: 'Pasta',
            description: 'Classic pasta with a rich tomato sauce.',
            price: 8,
            image: 'https://www.askchefdennis.com/wp-content/uploads/2020/04/hero-spaghetti-sauce-with-sausage-10-480x270.jpg',
            category: 'Main Courses',
        },
        {
            id: 3,
            name: 'Salad',
            description: 'Fresh salad with a variety of vegetables.',
            price: 6,
            image: 'https://i.ytimg.com/vi/PMjreZH1bzU/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD9-_u3ED_lmqJ-M5sZHup7-meUng',
            category: 'Appetizers',
        },
        {
            id: 4,
            name: 'Grilled Salmon',
            description: 'Freshly grilled salmon with herbs.',
            price: 15,
            image: 'https://www.cookingclassy.com/wp-content/uploads/2018/05/grilled-lemon-herb-salmon-7-480x270.jpg',
            category: 'Main Courses',
        },
        {
            id: 5,
            name: 'Beef Steak',
            description: 'Juicy beef steak with mashed potatoes.',
            price: 20,
            image: 'https://img.freepik.com/premium-photo/classic-steakhouse-dinner-with-juicy-steak-creamy-mashed-potatoes_124507-141357.jpg',
            category: 'Main Courses',
        },
        {
            id: 6,
            name: 'Vegetarian Pasta',
            description: 'Creamy pasta with fresh vegetables.',
            price: 12,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPNjvcj86xOlvE3WnZNoLbKu9z315X0cV4HV65AuxW-LKo8rqX9LFXUlKjwHR88d2O4-Q&usqp=CAU',
            category: 'Main Courses',
        },
        {
            id: 7,
            name: 'Cheesecake',
            description: 'Creamy cheesecake with a berry topping.',
            price: 8,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS0LWGcCPmyxWnF2t5jddPPoLMG7hkQM5SzQ&s',
            category: 'Desserts',
        },
        {
            id: 8,
            name: 'Tiramisu',
            description: 'Classic Italian dessert with coffee flavor.',
            price: 9,
            image: 'https://i0.wp.com/cookingitalians.com/wp-content/uploads/2024/11/Tiramisu.jpg?fit=1344%2C768&ssl=1',
            category: 'Desserts',
        },
        {
            id: 11,
            name: 'Salad',
            description: 'Freshly grilled salmon with herbs.',
            price: 15,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8CsnfJAES6aybBywt_qlBmQrbn5UsjjRd8g&s',
            category: 'Appetizers',
        },
    ];
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredItems =
        selectedCategory === 'All'
            ? menuItems
            : menuItems.filter((item) => item.category === selectedCategory);

    const categories = ['All', 'Appetizers', 'Main Courses', 'Desserts'];

    return (
        <Container id="menu" className="my-5">
            <h2 className="text-center mb-4">Our Menu</h2>

            {/* Filter Buttons */}
            <div className="text-center mb-4">
                <ButtonGroup>
                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant={selectedCategory === category ? 'primary' : 'outline-primary'}
                            onClick={() => setSelectedCategory(category)}
                            className="me-2"
                        >
                            {category}
                        </Button>
                    ))}
                </ButtonGroup>
            </div>

            {/* Menu Items */}
            <Row>
                {filteredItems.map((item) => (
                    <Col key={item.id} md={4} className="mb-4">
                        <Card>
                            <Card.Img variant="top" src={item.image} />
                            <Card.Body>
                                <Card.Title>{item.name}</Card.Title>
                                <Card.Text>{item.description}</Card.Text>
                                <Card.Text>${item.price}</Card.Text>
                                <Button variant="primary" onClick={() => addToCart(item)}>
                                    Add to Cart
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>

    );
};

export default Menu;

