import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <Link to='/'>홈</Link>
      {'|'}
      <Link to='/produchs'>상품목록</Link>
      {'|'}
      <Link to='/cart'>장바구니</Link>
    </nav>
  );
}

export default Navbar;
