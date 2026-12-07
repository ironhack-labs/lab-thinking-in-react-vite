import { useState } from "react"

function SearchBar ({search, onSearching, onCheckbox}) {

    return <>
        <div className="searchBar">
            <label> Search </label>
            <input 
            type="text"
            value={search}
            onChange={onSearching}
             />
            <div className="checkBox">
                <input 
                type="checkbox"
                onChange={(event) => onCheckbox(event)}
                 />
                <label> Only show products in stock </label>
            </div>
        </div>
    </>
    
}

export default SearchBar