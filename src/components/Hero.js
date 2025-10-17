// src/components/Hero.js
import React from 'react';
import { Carousel, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <Carousel>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/f3/94/d9/caption.jpg?w=500&h=300&s=1"
                    alt="Appetizers"
                />
                <Carousel.Caption>
                    <h3>Appetizers</h3>
                    <p>Start your meal with our delicious appetizers.</p>
                    <Button as={Link} to="/menu?category=Appetizers" variant="primary">
                        View Appetizers
                    </Button>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSFnO2x8ku7NaYWboJj01rAI_JzvzPjOGAkiklUKSWp9JOMg6aIy86QKTNVuzYWgwUHWI&usqp=CAU"
                    alt="Main Courses"
                />
                <Carousel.Caption>
                    <h3>Main Courses</h3>
                    <p>Explore our hearty and satisfying main dishes.</p>
                    <Button as={Link} to="/menu?category=Main Courses" variant="primary">
                        View Main Courses
                    </Button>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src="https://media.cnn.com/api/v1/images/stellar/prod/220126081833-pizza-hut-spicy-lover.jpg?c=16x9&q=h_833,w_1480,c_fill"
                    alt="Desserts"
                />
                <Carousel.Caption>
                    <h3>Desserts</h3>
                    <p>End your meal with our sweet treats.</p>
                    <Button as={Link} to="/menu?category=Desserts" variant="primary">
                        View Desserts
                    </Button>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    );
};

export default Hero;