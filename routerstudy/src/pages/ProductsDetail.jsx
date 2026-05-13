import { useParams, useNavigate } from 'react-router-dom';
import products from '../data';

function ProductsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((item) => item.id === Number(id));
  if (!product) {
    return <h2>상품이 없습니다.</h2>;
  }

  return (
    <div>
      <h1>상품 상세</h1>
      <h2>{product.name}</h2>
      <p>{product.price}원</p>
      <button onClick={() => navigate('/cart')}>장바구니 이동</button>
    </div>
  );
}

export default ProductsDetail;
