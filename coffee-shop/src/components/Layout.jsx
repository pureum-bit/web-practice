import { NavLink, Outlet } from 'react-router-dom'; // 페이지 이동을 위한 링크 컴포넌트와 자식 컴포넌트 출력용 컴포넌트 임포트
// Layout 컴포넌트는 모든 페이지에 공통적으로 적용되는 상단/하단 내용을 정의한다

function Layout() {
  return (
    <div className='app-container'>
      <header>
        <div className='logo'>COFFEE SHOP</div>
        <nav>
          <NavLink
            to='/'
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Home
          </NavLink>
          <NavLink
            to='/menu'
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Menu
          </NavLink>
          <NavLink
            to='/about'
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            About
          </NavLink>
          <NavLink
            to='/contact'
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Contact
          </NavLink>
        </nav>
      </header>

      {/* 최소 높이를 설정하여 Footer가 계속 화면 하단에 위치하도록 하지 */}
      {/* 100vh-80px calc*/}
      <main style={{ minHeight: 'calc(100vh-80px)' }}>
        <Outlet />
      </main>

      <footer>
        <p>&copy; 2026 Coffee Shop. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Layout;
