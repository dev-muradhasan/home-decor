import React from 'react';
import { Link } from 'react-router';

const ProdactCard = ({product}) => {
  const {image,name,id,category,price} = product
    
    return (
      <div className="card bg-base-100 shadow-sm hover:scale-105 transition ease-in-out border">
        <figure className='h-64 overflow-hidden'>
          <img
          className='w-full object-cover'
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{name}</h2>
          <p>
          Category: {category}
          </p>
          <p>Price: ${price}</p>
          <div className="card-actions justify-end">
            <Link to={`/product/${id}`} className="btn btn-outline">View Details</Link>
          </div>
        </div>
      </div>
    );
};

export default ProdactCard;