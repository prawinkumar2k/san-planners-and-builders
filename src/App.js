import { Route, Routes } from 'react-router-dom';
import i18n from './i18n';
import { useState, useEffect } from 'react';
import Header from './components/blocks/Header';
import './css/App.css';
import './css/main.css';

import * as bootstrap from 'bootstrap';

import Logo from './assets/SAN Planners Logo cropped.png'
import Home from './components/pages/Home';
import Services from './components/pages/Services';
import About from './components/pages/About';
import Projects from './components/pages/Projects';
import Contact from './components/pages/Contact';
import NotFound from './components/pages/NotFound';
import Footer from './components/blocks/Footer';
import Careers from './components/pages/Careers';
import HeaderAccordion from './components/blocks/CustomAccordion'

import Blueprint from './components/pages/services/Blueprint';
import DTCP from './components/pages/services/DTCPLayout';
import Design3D from './components/pages/services/Design3D';
import Design2D from './components/pages/services/Design2D';
import StructuralDesign from './components/pages/services/StructuralDesign';
import Construction from './components/pages/services/Construction';
import Estimation from './components/pages/services/Estimation';
import Documentation from './components/pages/services/Documentation';
import FMB from './components/pages/services/FMB';

import BlueprintProjects from './components/pages/projects/Blueprint';
import DtcpProjects from './components/pages/projects/Dtcp';
import InteriorProjects from './components/pages/projects/Interior';
import ExteriorProjects from './components/pages/projects/Exterior';
import Design3DProjects from './components/pages/projects/Design3D';

function App() {


  const [modelBox, setModelBox] = useState(null)
  const [ln, setLn] = useState('en')
  const [mountAccordion, setMountAccordion] = useState(true)

  const closeOffcanvas = () => {
    const offcanvasElement = document.getElementById('offcanvasExample');
    const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement); // Get the existing instance
    if (offcanvas) {
      offcanvas.hide(); // Close it
    }

    const backdrop = document.querySelector('.offcanvas-backdrop');
    if (backdrop) {
      backdrop.remove();
    }

  };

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
      // modal.show();
  },[])

  return (
    <div className='container-fluid p-0 bg-white position-relative'>
      <Header ln={ln} changeLanguage={changeLanguage} setMountAccordion={setMountAccordion} />

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/services' element={<Services/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/projects' element={<Projects/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/career' element={<Careers/>} />
        <Route path='*' element={<NotFound/>} />


        <Route path='/blueprint-approvals' element={<Blueprint/>} />
        <Route path='/dtcp-layout' element={<DTCP/>} />
        <Route path='/design-3d' element={<Design3D/>} />
        <Route path='/design-2d' element={<Design2D/>} />
        <Route path='/structural-design' element={<StructuralDesign/>} />
        <Route path='/construction' element={<Construction/>} />
        <Route path='/estimation' element={<Estimation/>} />
        <Route path='/documentation' element={<Documentation/>} />
        <Route path='/fmb' element={<FMB/>} />


        <Route path='/project-blueprint' element={<BlueprintProjects/>} />
        <Route path='/project-dtcp' element={<DtcpProjects/>} />
        <Route path='/project-interior' element={<InteriorProjects/>} />
        <Route path='/project-exterior' element={<ExteriorProjects/>} />
        <Route path='/project-3d' element={<Design3DProjects/>} />



      </Routes>

      <Footer/>

      <div className='header-translation p-2 rounded-start position-fixed bottom-0 end-0 bg-light' style={{zIndex: '1001'}}>
            <h5>Translate page/ மொழிபெயர்க்க?</h5>
            <button className={`btn fw-bold ${ln==='en'?'btn-dark':'btn-outline-dark'}`} onClick={()=>changeLanguage('en')}><i className='bi bi-translate'></i> English</button>
            <button className={`btn fw-bold ${ln==='tn'?'btn-dark':'btn-outline-dark'}`} onClick={()=>changeLanguage('tn')}><i className='bi bi-translate'></i> தமிழ்</button>
        </div>


      <div className="offcanvas offcanvas-start" tabIndex="-1" id="offcanvasExample" aria-labelledby="offcanvasExampleLabel" data-bs-backdrop="static" data-bs-scroll="true">
        <div className="offcanvas-header">
        <h5 className="offcanvas-title" id="offcanvasExampleLabel">
        <div className='text-center' style={{width: 'fit-content'}}>
            <img src={Logo} alt='SAN' style={{height: '60px'}} />
            </div>
        </h5>
        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close" onClick={()=>setMountAccordion(false)}></button>
        </div>
        <div className="offcanvas-body">
          {mountAccordion&&<HeaderAccordion closeFunc={closeOffcanvas} ln={ln} changeLanguage={changeLanguage}/>}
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
