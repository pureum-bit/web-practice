import { Outlet } from 'react-router-dom';
import Navbar from './../components/Navbar';

function Layout() {
  return (
    <>
      <Navbar />
      <hr />
      <main>
        {/* 내용이 출력될 위치(공간)을 미리 확보 */}
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
