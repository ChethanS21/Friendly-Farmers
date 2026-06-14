import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from './pages/Home';
import Collection from './pages/Collection';
import About from './pages/About';
import Contact from './pages/Contact';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Login from './pages/Login';
import PlaceOrder from './pages/PlaceOrder';
import Orders from './pages/Orders';
import Navbar from './components/Navbar';
import Footer from "./components/Footer";
import Farmer from './pages/Farmer';
import Chat from './pages/Chat';
import SerachBar from "./components/SearchBar";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import DeliverySignup from './pages/DeliverySignup';
import DeliveryLogin from './pages/DeliveryLogin';
import DeliveryDashboard from './pages/DeliveryDashboard';
import DeliveryOrders from "./pages/DeliveryOrders";
import DeliveryAuth from "./pages/DeliveryAuth";
import Verify from './pages/Verify'; // ✅ Import Verify page

const App = () => {
  const location = useLocation();

  // Hide Navbar, Footer, SearchBar for delivery pages
  const isDeliveryRoute = location.pathname.startsWith("/delivery");

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
      <ToastContainer />
      
      {!isDeliveryRoute && <Navbar />}
      {!isDeliveryRoute && <SerachBar />}

      <Routes>
        {/* Main User Routes */}
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/place-order' element={<PlaceOrder />} />
        <Route path='/orders' element={<Orders />} />
        <Route path='/farmer' element={<Farmer />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/verify" element={<Verify />} /> {/* ✅ Stripe success/cancel handler */}

        {/* Delivery Partner Routes */}
        <Route path="/delivery-signup" element={<DeliverySignup />} />
        <Route path="/delivery-login" element={<DeliveryLogin />} />
        <Route path="/delivery-dashboard" element={<DeliveryDashboard />} />
        <Route path="/delivery-orders" element={<DeliveryOrders />} />
        <Route path="/delivery-auth" element={<DeliveryAuth />} />
      </Routes>

      {!isDeliveryRoute && <Footer />}
    </div>
  );
};

export default App;
