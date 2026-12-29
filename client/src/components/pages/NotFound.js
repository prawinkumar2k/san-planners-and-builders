import React from 'react'
import Svg from '../../assets/404.svg'
import { useNavigate } from 'react-router-dom'

const NotFound = () => {

  const navigatePage = useNavigate()

  return (
    <div className='sp-wrap text-center'>
        <img className='my-5 img-fluid mx-auto d-block' style={{maxWidth: '420px'}} src={Svg} alt='Page not found' />
        <h1>Page Not Found</h1>
        <p className='mx-auto'>The page you are searching for could not be found.</p>
        <button className='btn btn-primary rounded-pill px-4' onClick={()=>navigatePage('/')}>Go to Homepage</button>
    </div>
  )
}

export default NotFound