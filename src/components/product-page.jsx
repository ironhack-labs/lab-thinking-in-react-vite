import { useState } from "react";
import jsonData from "../data.json";
import SearchBar from "./search-bar/search-bar";
import "./search-bar/search-bar.css"
import ProductTable from "./product-table/product-table";

function ProductsPage() {
  const [products, setProducts] = useState(jsonData);

  return (
    <div>
      <h1>IronStore</h1>
      <SearchBar />
      <ProductTable products={products} />
    </div>
  );
}

export default ProductsPage