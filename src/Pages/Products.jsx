import React from 'react';
import useProducts from '../Hooks/useProducts';
import ProdactCard from '../Components/ProdactCard';
import { Link } from 'react-router';

const Products = () => {
    const {products} = useProducts()
    console.log(products);
    
    return (
      <div>
        <div className="flex justify-between items-center pb-5">
          <h3 className="text-3xl font-semibold">Featured Products</h3>
          <Link to={"/products"} className="btn btn-outline">
            Search
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProdactCard key={product.id} product={product}></ProdactCard>
          ))}
        </div>
      </div>
    );
};

export default Products;