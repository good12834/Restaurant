// src/pages/Home.js
import React from 'react';
import { Button, Carousel } from 'react-bootstrap'; // Import Carousel
import { Link } from 'react-router-dom'; // Import Link
import Testimonials from '../components/Testimonials';
import SpecialOffers from '../components/SpecialOffers';
import ChefSpecial from '../components/ChefSpecial';


import Events from '../components/Events';
function Home() {
    return (

        <div>

            {/* Carousel Section */}

            <Carousel>
                <Carousel.Item>
                    <img
                        className="d-block w-100"
                        src="https://www.rewardsnetwork.com/wp-content/uploads/2015/09/Appetizer_Main1.jpg"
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
                        src="https://www.southernliving.com/thmb/XIHmbOagRrWxoOOrYnQih5VEV9A=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/2548301_QFSHe_646_0_0_0-fbd2a27e126942c8b33dbc3d696b0501.jpg"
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
                        src="https://irepo.primecp.com/2015/07/227459/Strawberry-Cream-Puffs_Large600_ID-1079690.jpg?v=1079690"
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

            {/* Other Sections */}
            <Testimonials />
            <SpecialOffers />
            <ChefSpecial />
            <Events />
        </div>

    );
}

export default Home;