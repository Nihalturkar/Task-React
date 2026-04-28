import React from 'react';
import { Link } from 'react-router-dom';
import data from '../data.json';
import './Home.css';

function Home() {
  // Group items by category
  const categories = {};
  data.forEach((item, index) => {
    if (!categories[item.category]) {
      categories[item.category] = [];
    }
    categories[item.category].push({ ...item, index });
  });

  return (
    <div className="home">
      {Object.keys(categories).map((categoryName) => (
        <div className="category-section" key={categoryName}>
          <h2 className="category-title">{categoryName}</h2>
          <div className="items-grid">
            {categories[categoryName].map((item) => (
              <Link
                to={`/item/${item.index}`}
                key={item.index}
                className="item-card"
              >
                <div className="item-image-container">
                  <img src={item.image} alt={item.itemname} className="item-image" />
                </div>
                <div className="item-info">
                  <h3 className="item-name">{item.itemname}</h3>
                  <p className="item-preview">
                    {item.itemprops[0].label}: {item.itemprops[0].value}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
