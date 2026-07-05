import React, { useState } from "react";
import useProducts from "../Hooks/useProducts";
import ProdactCard from "../Components/ProdactCard";
import SkeletonLoader from "../Components/SkeletonLoader";
// import SkeletonLoader from "../Components/SkeletonLoader";

const Products = () => {
  const { products, loading } = useProducts();
  const [search, setSearch] = useState("");
  const term = search.toLowerCase().replace(/\s+/g, "");
  const searchedProducts = term
    ? products.filter((product) =>
        product.name.toLowerCase().replace(/\s+/g, "").includes(term),
      )
    : products;

  return (
    <div className="pt-3 md:pt-0">
      <div className="flex flex-col-reverse md:flex-row gap-3 md:gap-0 justify-between items-center pb-1 md:pb-5 space-y-3">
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
      {loading ? (
        <SkeletonLoader count={16}></SkeletonLoader>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {searchedProducts.map((product) => (
            <ProdactCard key={product.id} product={product}></ProdactCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
