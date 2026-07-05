import React, { useState } from 'react';
import useProducts from '../Hooks/useProducts';
import ProdactCard from '../Components/ProdactCard';

const Products = () => {
  const {products} = useProducts()
  const [search,setSearch]= useState('')
  const term = search.toLowerCase().replace(/\s+/g, "");
  const searchedProducts = term
    ? products.filter((product) =>
        product.name.toLowerCase().replace(/\s+/g, "").includes(term),
      )
    : products;
    
    return (
      <div>
        <div className="flex justify-between items-center pb-5">
          <h3 className="text-3xl font-semibold">
            All Products{" "}
            <span className="text-sm text-gray-500">
              {" "}
              ({searchedProducts.length}) Products found
            </span>
          </h3>
          <label className="input">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="search"
              placeholder="Search Products"
            />
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {searchedProducts.map((product) => (
            <ProdactCard key={product.id} product={product}></ProdactCard>
          ))}
        </div>
      </div>
    );
};

export default Products;