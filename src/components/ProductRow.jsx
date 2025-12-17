
function ProductRow({ product }) {
    return (
        <tbody key={product.id}>
            <tr>
                <td style={{color: !product.inStock && 'red'}}>{product.name}</td>
                <td>{product.price}</td>
            </tr>
        </tbody>
    );
}

export default ProductRow;