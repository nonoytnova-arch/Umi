





















































































import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Product from "./components/Product";
import ProductDetail from "./components/ProductDetail";
import Footer from "./components/Footer";
import Account from "./components/user account";
import Signin from "./components/Signin";
import Signup from "./components/Signup";
import GoogleAuth from "./components/GoogleAuth";
import { CartProvider } from "./context/CartContext";
import Cart from "./components/Cart";

function App() {
  return (
  <CartProvider>
    <>
      <Navbar />
      <Banner />
      

      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        
        <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/google-auth" element={<GoogleAuth />} />
      <Route path="/cart" element={<Cart />} />
       
      </Routes>
      <Account />
      
      <Footer />
    </>
  </CartProvider>
  );
}

export default App;




/* import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Product from "./components/Product";
import ProductDetail from "./components/ProductDetail";
import Footer from "./components/Footer";
import Account from "./components/user account";
import Signin from "./components/Signin";
import Signup from "./components/Signup";
import GoogleAuth from "./components/GoogleAuth";

function App() {
  return (
    <>
      <Navbar />
      <Banner />

      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/account" element={<Account />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/google-auth" element={<GoogleAuth />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App; */
