import "./product-row.css"

function ProductRow ({name, price, inStock}) {
    return <tr className={`product ${!(inStock) ? "outOfStock" : ""}`}>
        <th>{name}</th>
        <th>{price}</th>
    </tr>
}

export default ProductRow