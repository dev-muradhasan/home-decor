import React from 'react';
import { Link } from 'react-router';
import ProdactCard from '../Components/ProdactCard';
import useProducts from '../Hooks/useProducts';
import SkeletonLoader from '../Components/SkeletonLoader';

const Home = () => {
    const {products,loading, error} = useProducts();
    const slicedProducts = products.slice(0,6)
    
    return (
      <div>
        <div className="flex justify-between items-center pb-5">
          <h3 className="text-xl md:text-3xl font-semibold">Featured Products</h3>
          <Link to={"/products"} className="btn btn-outline">
            See All Products
          </Link>
        </div>
        {loading ? (
          <SkeletonLoader></SkeletonLoader>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {slicedProducts.map((product) => (
              <ProdactCard key={product.id} product={product}></ProdactCard>
            ))}
          </div>
        )}
      </div>
    );
};

export default Home;