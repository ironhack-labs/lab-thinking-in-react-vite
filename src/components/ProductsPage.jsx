
import { useState } from "react";
import jsonData from "./../data.json";
import { SearchBar, ProductTable } from '../components'

function ProductsPage() {
    const [products, setProducts] = useState(jsonData);
    const [search, setSearch] = useState("");
    const [check, setCheck] = useState(false);

    return (
        <div className="container">
            <h1>IronStore</h1>
            <SearchBar word={search} setWord={setSearch} setCheck={setCheck}></SearchBar>
            <ProductTable productsList={products} filteredList={search} filterCheck={check}></ProductTable>
        </div>
    );
}

export default ProductsPage;