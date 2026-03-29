
function SearchBar({ search, setWord, setCheck }) {

    function handleSearch(event) {
        setWord(event.target.value)
    }

    function handleCheck(event) {
        setCheck(event.target.checked)
    }

    return (
        <div className="d-flex flex-column gap-3 mb-5">
            <label>Search</label>
            <input type="text" value={search} onChange={handleSearch}/>
            <div className="d-flex justify-content-center gap-2">
                <input type="checkbox" onChange={handleCheck} />
                <label>Only show products in stock</label>
            </div>
        </div>
    );
}

export default SearchBar;