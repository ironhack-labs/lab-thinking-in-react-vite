import { useState } from "react";
import jsonData from "../data.json";
import SearchBar from "./search-bar/search-bar";
import "./search-bar/search-bar.css"
import ProductTable from "./product-table/product-table";

function ProductsPage() {
  const [products, setProducts] = useState(jsonData);
  const [searchProducts, setSearchProducts] = useState(products)
  const [isSearching, setIsSearching] = useState(false)
  const [search, setSearch] = useState("")
  const [beforeFilter, setBeforeFilter] = useState([])

  const handleSearch = (word) => {
    if (word === "") {
        setSearchProducts(products)
    } else {
        setSearchProducts(products.filter((product) => product.name.toLowerCase().includes(word.toLowerCase())))
    }
  }

  const handleSearching = (event) => {
        const word = event.target.value
    
        setSearch(word)
        handleSearch(word)
        setIsSearching(word !== "")
    }

  const handleCheckbox = (event) => {
        if (event.target.checked === true) {
            setIsSearching(true)
            setBeforeFilter(searchProducts)
            setSearchProducts(searchProducts.filter((product) => !product.inStock))
        }

        if (event.target.checked === false && search!== "") {
            setSearchProducts(beforeFilter)
        }

        if(event.target.checked === false && search === "") {
            setIsSearching(false)
            setSearchProducts(products)
        }
    }

  return (
    <div>
      <h1>IronStore</h1>
      <SearchBar search={search} onSearching={handleSearching} onCheckbox={handleCheckbox} />
      <ProductTable products={isSearching ? searchProducts : products} />
    </div>
  );
}

export default ProductsPage