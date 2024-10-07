import { Route, Routes, useNavigate } from 'react-router-dom';
import i18n from './i18n';
import { useState, useEffect } from 'react';
import Header from './components/blocks/Header';
import './css/App.css';
import './css/main.css';
import Logo from './assets/SAN Planners Logo cropped.png'
import Home from './components/pages/Home';
import Services from './components/pages/Services';
import About from './components/pages/About';
import Projects from './components/pages/Projects';
import Contact from './components/pages/Contact';
import NotFound from './components/pages/NotFound';
import Footer from './components/blocks/Footer';

function App() {

  const navigatePage = useNavigate()

  const [modelBox, setModelBox] = useState(null)
  const [ln, setLn] = useState('en')

  const changeLanguage = (lng) => {
      setLn(lng)
    i18n.changeLanguage(lng);
    modelBox.hide()
  };

  useEffect(()=>{
      const modal = new window.bootstrap.Modal(document.getElementById('myModal'), {
          backdrop: 'static'
      });
      setModelBox(modal)
      modal.show();
  },[])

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
            <img src={Logo} alt='SAN' style={{height: '60px'}} />
            </div>
        </h5>
        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
        <ul className='m-0' style={{listStyleType: 'none'}}>
            <li className='p-2 m-1 d-flex align-items-center justify-content-center gap-2' role='button' onClick={()=>navigatePage('/')}><span className="material-symbols-outlined fs-1">home</span>Home</li>
            <li className='p-2 m-1 d-flex align-items-center justify-content-center gap-2' role='button' onClick={()=>navigatePage('/services')}><span className="material-symbols-outlined fs-1">linked_services</span>Services</li>
            <li className='p-2 m-1 d-flex align-items-center justify-content-center gap-2' role='button' onClick={()=>navigatePage('/about')}><span className="material-symbols-outlined fs-1">source_environment</span>About Us</li>
            <li className='p-2 m-1 d-flex align-items-center justify-content-center gap-2' role='button' onClick={()=>navigatePage('/projects')}><span className="material-symbols-outlined fs-1">View_comfy_alt</span>Projects</li>
            <li className='p-2 m-1 d-flex align-items-center justify-content-center gap-2 btn btn-primary rounded-pill' role='button' onClick={()=>navigatePage('/contact')}><span className="material-symbols-outlined fs-1">contacts_product</span>Contact Us</li>
        </ul>
        </div>
      </div>


          {/* Modal */}
          <div className="modal fade" id="myModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">Translate page/ மொழிபெயர்க்க?</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                        <button className={`btn m-2 fw-bold ${ln==='en'?'btn-dark':'btn-outline-dark'}`} onClick={()=>changeLanguage('en')}><i className='bi bi-translate'></i> English</button>
                        <button className={`btn m-2 fw-bold ${ln==='tn'?'btn-dark':'btn-outline-dark'}`} onClick={()=>changeLanguage('tn')}><i className='bi bi-translate'></i> தமிழ்</button>
                    </div>
                </div>
            </div>
        </div>

    </div>
  );
}

export default App;
