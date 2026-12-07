function SearchBar () {
    return <>
        <div className="searchBar">
            <label> Search </label>
            <input type="text" />
            <div className="checkBox">
                <input type="checkbox" />
                <label> Only show products in stock </label>
            </div>
        </div>
    </>
    
}

export default SearchBar