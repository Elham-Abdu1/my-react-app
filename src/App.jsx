import './App.css';
import Nav from './components/Nav/Nav';
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import Footer from './components/Footer/Footer';
import About from './components/About/About';
import Rooms from './components/Rooms/Room';
import Sevices from './components/Services/Services';
import Testimonials from './components/Testimonials/Testimonials';

function App() {

  return (
     <>
     <Nav></Nav>
     <Header></Header>
     <Home></Home>
     <Rooms></Rooms>
     <About></About>
     <Testimonials></Testimonials>
     <Sevices></Sevices>
    <Footer></Footer>
     
     </>
  )
}

export default App
