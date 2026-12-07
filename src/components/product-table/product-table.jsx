import ProductRow from "../product-row/product-row"
import "./product-table.css"


function ProductTable ({products}) {
    return <div className="table">
        <table className="productTable">
        <thead>
            <tr>
                <th> Name </th>
                <th> Price </th>
            </tr>
        </thead>
        <tbody>
            {products.map((product) => (
                <ProductRow key={product.id} name={product.name} price={product.price} inStock={product.inStock} />
            ))}
        </tbody>

        </table> 
    </div>

}

export default ProductTable