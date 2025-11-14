
import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Page/Home/Home'
import Wishlist from './Page/Wishlist/Wishlist';
import NavBar from './component/NavBar/NavBar';
import Footer from './component/Footer/Footer';
import Compare from './Page/Compare/Compare';
import Item from './Page/Item/Item';
import Cart from './Page/Cart/Cart';
import Brand from './Page/Brand/Brand';
function App() {

  return (
    <>
      <Router>
      <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/item" element={<Item />} />
          <Route path="/cart" element={<Cart />} />
          <Route path='/catogary' element={<Brand/>} />
        </Routes>
        <Footer />
      </Router>
    </>
  )
}

export default App
