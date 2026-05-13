import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom';
import Layout from './components/Layout'; // 공통 레이아웃
import Home from './pages/Home'; // 홈 페이지
import Menu from './pages/Menu'; // 메뉴 페이지
import About from './pages/About'; // 브랜드 스토리 페이지
import Contact from './pages/Contact'; // 연락처 페이지
import './styles/index.css';

// 1. createBrowserRouter와 createRoutesFromElements를 사용하여 라우터 객체 생성
const router = createBrowserRouter(
  createRoutesFromElements(
    /* 부모 Route로 Layout을 설정하여 모든 페이지에 공통 레이아웃 적용 */
    <Route path='/' element={<Layout />}>
      <Route index element={<Home />} />
      <Route path='menu' element={<Menu />} />
      <Route path='about' element={<About />} />
      <Route path='contact' element={<Contact />} />
    </Route>,
  ),
);

function App() {
  // 2. RouterProvider를 통해 애플리케이션에 라우터 설정 적용
  return <RouterProvider router={router} />;
}

export default App;

//Router(단수) Routers(복수)
