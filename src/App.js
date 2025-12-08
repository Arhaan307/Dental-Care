import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Header from './Components/Header';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import About from './Pages/About';
import Service from './Pages/Service';
import Pricingplan from './Pages/Pricingplan';
import Ourdentist from './Pages/Ourdentist';
import Testimonial from './Pages/Testimonial';
import Appointment from './Pages/Appointment';
import Contact from './Pages/Contact';
import Login from "./Pages/Login";
import Register from "./Pages/Register"
import {BrowserRouter as Router ,Routes,Route} from "react-router-dom";
function App() {
  return (
    <>
    <Router>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/About" element={<About/>}></Route>
        <Route path="/Service" element={<Service/>}></Route>
        <Route path="/Pricingplan" element={<Pricingplan/>}></Route>
        <Route path="/Ourdentist" element={<Ourdentist/>}></Route>
        <Route path="/Testimonial" element={<Testimonial/>}></Route>
        <Route path="/Appointment" element={<Appointment/>}></Route>
        <Route path="/Contact" element={<Contact/>}></Route>
        <Route path="/Login" element={<Login/>}></Route>
        <Route path="/Register" element={<Register/>}></Route>
      </Routes>
      <Footer/>
    </Router>
    </>
  );
}

export default App;
