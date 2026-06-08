import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';

const plants = [
  // Category 1: Air Purifying
  { id: 1, name: 'Snake Plant', category: 'Air Purifying', price: 25, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1b7e?w=500&auto=format&fit=crop' },
  { id: 2, name: 'Spider Plant', category: 'Air Purifying', price: 15, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d40?w=500&auto=format&fit=crop' },
  { id: 3, name: 'Peace Lily', category: 'Air Purifying', price: 30, image: 'https://images.unsplash.com/photo-1593696954577-ab3d39317b97?w=500&auto=format&fit=crop' },
  { id: 4, name: 'Boston Fern', category: 'Air Purifying', price: 20, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d40?w=500&auto=format&fit=crop' }, // Reusing for simplicity, replace with real image URL if needed
  { id: 5, name: 'Rubber Plant', category: 'Air Purifying', price: 35, image: 'https://images.unsplash.com/photo-1604762511417-64d5cb78013f?w=500&auto=format&fit=crop' },
  { id: 6, name: 'Aloe Vera', category: 'Air Purifying', price: 18, image: 'https://images.unsplash.com/photo-1596547609652-9cb5d8d8fc06?w=500&auto=format&fit=crop' },
  
  // Category 2: Low Light
  { id: 7, name: 'ZZ Plant', category: 'Low Light', price: 28, image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=500&auto=format&fit=crop' },
  { id: 8, name: 'Pothos', category: 'Low Light', price: 12, image: 'https://images.unsplash.com/photo-1598880940080-c9a41b590e8e?w=500&auto=format&fit=crop' },
  { id: 9, name: 'Cast Iron Plant', category: 'Low Light', price: 40, image: 'https://images.unsplash.com/photo-1610815410141-86a032336338?w=500&auto=format&fit=crop' },
  { id: 10, name: 'Chinese Evergreen', category: 'Low Light', price: 22, image: 'https://images.unsplash.com/photo-1611145318181-42e7534dc473?w=500&auto=format&fit=crop' },
  { id: 11, name: 'Parlor Palm', category: 'Low Light', price: 19, image: 'https://images.unsplash.com/photo-1600411832986-5a4477b64a1c?w=500&auto=format&fit=crop' },
  { id: 12, name: 'Philodendron', category: 'Low Light', price: 24, image: 'https://images.unsplash.com/photo-1612450410714-c13f6de48a8b?w=500&auto=format&fit=crop' },

  // Category 3: Succulents
  { id: 13, name: 'Echeveria', category: 'Succulents', price: 10, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500&auto=format&fit=crop' },
  { id: 14, name: 'Jade Plant', category: 'Succulents', price: 15, image: 'https://images.unsplash.com/photo-1597055181300-84ce3f587d60?w=500&auto=format&fit=crop' },
  { id: 15, name: 'Haworthia', category: 'Succulents', price: 12, image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=500&auto=format&fit=crop' },
  { id: 16, name: 'Burro’s Tail', category: 'Succulents', price: 20, image: 'https://images.unsplash.com/photo-1517141513280-928ab026af8f?w=500&auto=format&fit=crop' },
  { id: 17, name: 'String of Pearls', category: 'Succulents', price: 25, image: 'https://images.unsplash.com/photo-1615555437885-c54c3e387c9d?w=500&auto=format&fit=crop' },
  { id: 18, name: 'Zebra Plant', category: 'Succulents', price: 14, image: 'https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?w=500&auto=format&fit=crop' },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const handleAddToCart = (plant) => {
    dispatch(addItem({ name: plant.name, image: plant.image, cost: plant.price }));
  };

  const categories = [...new Set(plants.map(plant => plant.category))];

  return (
    <div className="product-list-container">
      <h1 className="page-title">Our Plants</h1>
      {categories.map(category => (
        <div key={category} className="category-section">
          <h2 className="category-title">{category}</h2>
          <div className="plant-grid">
            {plants.filter(plant => plant.category === category).map(plant => {
              const isAdded = cartItems.some(item => item.name === plant.name);
              return (
                <div key={plant.id} className="plant-card">
                  <div className="plant-image-container">
                    <img src={plant.image} alt={plant.name} className="plant-image" />
                  </div>
                  <div className="plant-details">
                    <h3>{plant.name}</h3>
                    <p className="price">${plant.price}</p>
                    <button 
                      className={`add-to-cart-btn ${isAdded ? 'added' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAdded}
                    >
                      {isAdded ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
