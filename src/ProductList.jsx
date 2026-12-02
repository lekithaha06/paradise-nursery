import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

// Placeholder shown if a plant image fails to load
const fallbackImage = (name) =>
  `https://placehold.co/300x300/4caf50/ffffff?text=${encodeURIComponent(name)}`;

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
        description: 'Produces oxygen at night, improving air quality for better sleep.',
        cost: 15,
      },
      {
        name: 'Spider Plant',
        image: 'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg',
        description: 'Filters formaldehyde and xylene from the air.',
        cost: 12,
      },
      {
        name: 'Peace Lily',
        image: 'https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg',
        description: 'Removes mold spores and purifies the air.',
        cost: 18,
      },
      {
        name: 'Boston Fern',
        image: 'https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg',
        description: 'Adds humidity to the air and removes toxins.',
        cost: 20,
      },
      {
        name: 'Rubber Plant',
        image: 'https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg',
        description: 'Easy to care for and effective at removing toxins.',
        cost: 17,
      },
      {
        name: 'Aloe Vera',
        image: 'https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg',
        description: 'Purifies the air and its gel soothes minor burns.',
        cost: 14,
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image: 'https://placehold.co/300x300/9575cd/ffffff?text=Lavender',
        description: 'Calming scent, used in aromatherapy to relax.',
        cost: 20,
      },
      {
        name: 'Jasmine',
        image: 'https://placehold.co/300x300/f5f5f5/4caf50?text=Jasmine',
        description: 'Sweet-smelling flowers that fill a room with fragrance.',
        cost: 18,
      },
      {
        name: 'Rosemary',
        image: 'https://placehold.co/300x300/558b2f/ffffff?text=Rosemary',
        description: 'Invigorating scent, also great for cooking.',
        cost: 15,
      },
      {
        name: 'Mint',
        image: 'https://placehold.co/300x300/66bb6a/ffffff?text=Mint',
        description: 'Refreshing aroma, perfect for teas and desserts.',
        cost: 12,
      },
      {
        name: 'Lemon Balm',
        image: 'https://placehold.co/300x300/c0ca33/ffffff?text=Lemon+Balm',
        description: 'Citrus scent that helps reduce stress and anxiety.',
        cost: 14,
      },
      {
        name: 'Hyacinth',
        image: 'https://placehold.co/300x300/ec407a/ffffff?text=Hyacinth',
        description: 'Fragrant spring flowers in vibrant colours.',
        cost: 22,
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      {
        name: 'ZZ Plant',
        image: 'https://placehold.co/300x300/2e7d32/ffffff?text=ZZ+Plant',
        description: 'Thrives in low light and tolerates irregular watering.',
        cost: 25,
      },
      {
        name: 'Pothos',
        image: 'https://placehold.co/300x300/43a047/ffffff?text=Pothos',
        description: 'Fast-growing trailing vine that survives almost anywhere.',
        cost: 10,
      },
      {
        name: 'Cast Iron Plant',
        image: 'https://placehold.co/300x300/1b5e20/ffffff?text=Cast+Iron',
        description: 'Nearly indestructible and happy in deep shade.',
        cost: 24,
      },
      {
        name: 'Jade Plant',
        image: 'https://placehold.co/300x300/388e3c/ffffff?text=Jade+Plant',
        description: 'A hardy succulent that stores water in its leaves.',
        cost: 13,
      },
      {
        name: 'Echeveria',
        image: 'https://placehold.co/300x300/80cbc4/ffffff?text=Echeveria',
        description: 'Rosette-shaped succulent needing very little water.',
        cost: 9,
      },
      {
        name: 'Chinese Evergreen',
        image: 'https://placehold.co/300x300/689f38/ffffff?text=Evergreen',
        description: 'Patterned leaves and tolerant of low light.',
        cost: 19,
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  // Total number of plants in the cart (shown on the cart icon)
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // A plant's button is disabled while it is in the cart
  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  return (
    <div>
      {/* Navbar: visible on both the Plants page and the Cart page */}
      <nav className="navbar">
        <div className="navbar-brand">
          <a href="/" onClick={handleHomeClick} className="brand-link">
            <span className="brand-name">Paradise Nursery</span>
            <span className="brand-tagline">Where Green Meets Serenity</span>
          </a>
        </div>
        <div className="navbar-links">
          <a href="/" onClick={handleHomeClick}>Home</a>
          <a href="#plants" onClick={handlePlantsClick}>Plants</a>
          <a href="#cart" onClick={handleCartClick} className="cart-link" aria-label="Cart">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 256 256"
              width="38"
              height="38"
              id="IconChangeColor"
            >
              <rect width="156" height="156" fill="none"></rect>
              <circle cx="80" cy="216" r="12"></circle>
              <circle cx="184" cy="216" r="12"></circle>
              <path
                d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                fill="none"
                stroke="#faf9f9"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
              ></path>
            </svg>
            <span className="cart-count">{totalQuantity}</span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid" id="plants">
          {plantsArray.map((section) => (
            <section key={section.category} className="category-section">
              <h2 className="category-title">{section.category}</h2>
              <div className="product-list">
                {section.plants.map((plant) => (
                  <div className="product-card" key={plant.name}>
                    <img
                      className="product-image"
                      src={plant.image}
                      alt={plant.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = fallbackImage(plant.name);
                      }}
                    />
                    <h3 className="product-title">{plant.name}</h3>
                    <p className="product-description">{plant.description}</p>
                    <div className="product-price">${plant.cost}</div>
                    <button
                      className={`product-button ${isInCart(plant.name) ? 'added-to-cart' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant.name)}
                    >
                      {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
