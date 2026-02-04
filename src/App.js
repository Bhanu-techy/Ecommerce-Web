import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import VendorPage from './components/VendorPage';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import './App.css';

function App() {
  return (
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<Login/>} />
    <Route path='/products' element={<Home/>} />
    <Route path="/vendor" element={<VendorPage/>} />
    <Route path="/product/:id" element={<ProductDetails/>} />
    <Route path='/cart' element={<Cart/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
