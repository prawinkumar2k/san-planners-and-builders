import { Route, Routes } from 'react-router-dom';
import Header from './components/blocks/Header';
import './css/App.css';
import './css/main.css';
import Logo from './assets/SAN Logo cropped.png'
import Home from './components/pages/Home';
import Services from './components/pages/Services';
import About from './components/pages/About';
import Projects from './components/pages/Projects';
import Contact from './components/pages/Contact';
import NotFound from './components/pages/NotFound';
import Footer from './components/blocks/Footer';

function App() {
  return (
    <div className='container-fluid p-0 bg-white'>
      <Header/>

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/services' element={<Services/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/projects' element={<Projects/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='*' element={<NotFound/>} />
      </Routes>

      <Footer/>


      <div className="offcanvas offcanvas-start" tabIndex="-1" id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
        <div className="offcanvas-header">
        <h5 className="offcanvas-title" id="offcanvasExampleLabel">
        <div className='text-center' style={{width: 'fit-content'}}>
            <img src={Logo} alt='SAN' style={{height: '30px'}} />
                <h1 className='Logo-text m-0 text-primary'>Planners & Designers</h1>
            </div>
        </h5>
        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
        <ul className='m-0' style={{listStyleType: 'none'}}>
            <li className='p-2 m-1 d-flex align-items-center justify-content-center gap-2' role='button' onClick={()=>window.location.href='/'}><span className="material-symbols-outlined fs-1">home</span>Home</li>
            <li className='p-2 m-1 d-flex align-items-center justify-content-center gap-2' role='button' onClick={()=>window.location.href='/services'}><span className="material-symbols-outlined fs-1">linked_services</span>Services</li>
            <li className='p-2 m-1 d-flex align-items-center justify-content-center gap-2' role='button' onClick={()=>window.location.href='/about'}><span className="material-symbols-outlined fs-1">source_environment</span>About Us</li>
            <li className='p-2 m-1 d-flex align-items-center justify-content-center gap-2' role='button' onClick={()=>window.location.href='/projects'}><span className="material-symbols-outlined fs-1">View_comfy_alt</span>Projects</li>
            <li className='p-2 m-1 d-flex align-items-center justify-content-center gap-2 btn btn-primary rounded-pill' role='button' onClick={()=>window.location.href='/contact'}><span className="material-symbols-outlined fs-1">contacts_product</span>Contact Us</li>
        </ul>
        </div>
      </div>

    </div>
  );
}

export default App;
