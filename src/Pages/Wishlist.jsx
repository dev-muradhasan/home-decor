import React, { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { loadWishlist, removeFromWishlist } from "../Utilities/LocalStorage";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState(()=>loadWishlist());
  const [sortOrder, setSortOrder] = useState('none');

//   useEffect(() => {
//     const savedList = JSON.parse(localStorage.getItem("wishlist"));
//     if (savedList) setWishlist(savedList);
//   }, []);

  if(!wishlist.length) return <p>No data found</p>

  const handleRemove =(id)=>{
    // for remove product from wishlist
     removeFromWishlist(id)
    // for ui instant update
    setWishlist(pre=> pre.filter(p=> p.id !== id))
  }

  const sortedItem = (() => {
    if (sortOrder === "price-asc") {
      return [...wishlist].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-dasc") {
      return [...wishlist].sort((a, b) => b.price - a.price);
    } else {
      return wishlist;
    }
  })();

//   chart data
  const totalByCategory = {};
  wishlist.forEach((product) => {
    const category = product.category
    totalByCategory[category] = (totalByCategory[category] || 0) + product.price
  })
  const chartData = Object.keys(totalByCategory).map(category=> ({
    category,
    total : totalByCategory[category],
  }))


  return (
    <div className="pt-3 md:pt-0">
      <div className="flex flex-col-reverse md:flex-row gap-3 md:gap-  justify-between items-center pb-1 md:pb-5 space-y-3">
        <h3 className="text-3xl font-semibold">
          Wishlist{" "}
          <span className="text-sm text-gray-500">
            {" "}
            ({wishlist.length}) Products found
          </span>
        </h3>
        <label className="form-control w-full max-w-xs">
          <select
            className="select select-border"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sort by price</option>
            <option value="price-asc">Low --&gt; High</option>
            <option value="price-dasc">High --&gt; Low</option>
          </select>
        </label>
      </div>
      <div className="space-y-3">
        {sortedItem.map((p) => (
          <div
            key={p.id}
            className="card card-side bg-base-100 shadow-sm border"
          >
            <figure>
              <img
                className="w-40 h-28 object-cover"
                src={p.image}
                alt={p.name}
              />
            </figure>
            <div className="card-body">
              <h3 className="card-title">{p.name}</h3>
              <p className="text-base-content/70">{p.category}</p>
            </div>
            <div className="flex items-center gap-3 pr-2">
              <div className="font-semibold">${p.price}</div>
              <button
                onClick={() => handleRemove(p.id)}
                className="btn btn-outline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* chart */}
      <div className="space-y-3 mt-12">
        <h2 className="text-xl font-semibold">Wishlist Summery</h2>
        <div className="bg-base-100 border rounded-xl p-4 h-80">
          <ResponsiveContainer width={"100%"} height={"100%"}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray={"3 3"}></CartesianGrid>
              <XAxis dataKey={"category"}></XAxis>
              <YAxis></YAxis>
              <Tooltip></Tooltip>
              <Legend></Legend>
              <Bar dataKey={"total"} fill="#82ca9d"></Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
