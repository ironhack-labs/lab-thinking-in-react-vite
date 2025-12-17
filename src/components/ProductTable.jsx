
import ProductRow from "./ProductRow";

function ProductTable({ productsList, filteredList, filterCheck }) {
    return (
        <table className="table table-bordered table-striped mx-auto w-50">
            <thead>
                <tr>
                    <th className="w-50">Name</th>
                    <th className="w-50">Price</th>
                </tr>
            </thead>
            {productsList
                .filter((product) => product.name.toLowerCase().includes(filteredList))
                .filter((product) => filterCheck ? product.inStock : product.id.includes(""))
                .map((products) => (
                    <ProductRow product={products}></ProductRow>
            ))}
        </table>
    );
}

export default ProductTable;