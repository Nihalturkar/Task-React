import React from 'react';
import { useParams, Link } from 'react-router-dom';
import data from '../data.json';
import './ItemDetail.css';

function ItemDetail() {
  const { itemIndex } = useParams();
  const item = data[itemIndex];

  if (!item) {
    return (
      <div className="detail-page">
        <h2>Item not found!</h2>
        <Link to="/" className="back-btn">Go Back Home</Link>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <Link to="/" className="back-btn">← Back to Catalog</Link>

      <div className="detail-container">
        <div className="detail-image-container">
          <img src={item?.image} alt={item?.itemname} className="detail-image" />
        </div>

        <div className="detail-info">
          <span className="detail-category">{item?.category}</span>
          <h1 className="detail-name">{item?.itemname}</h1>

          <div className="detail-props">
            <h3>Specifications</h3>
            {item?.itemprops.map((prop, index) => (
              <div className="prop-row" key={index}>
                <span className="prop-label">{prop.label}</span>
                <span className="prop-value">{prop.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;
