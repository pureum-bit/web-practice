import { Link } from 'react-router-dom';
import products from '../data';

function Products() {
  return (
    <>
      <h1>상품 목록</h1>
      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>{product.price}원</p>
          <Link to={`/products/${product.id}`}>상세보기</Link>
          <hr />
        </div>
      ))}
    </>
  );
}

export default Products;
