import "./product-row.css"

function ProductRow ({name, price}) {
    return <tr>
                    <th>{name}</th>
                    <th>{price}</th>
                </tr>
}

export default ProductRow