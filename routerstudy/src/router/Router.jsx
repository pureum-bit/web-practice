import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from 'react-router-dom';
import Layout from './../layout/Layout';
import Cart from './../pages/Cart';
import Home from './../pages/Home';
import Products from './../pages/Products';
import ProductsDetail from './../pages/ProductsDetail';
import NotFound from './../pages/NotFound';

const Router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />}>
      <Route index element={<Home />} />
      <Route path='produchs' element={<Products />} />
      <Route path='produchs/:id' element={<ProductsDetail />} />
      <Route path='cart' element={<Cart />} />
      <Route path='*' element={<NotFound />} />
    </Route>,
  ),
);

export default Router;
