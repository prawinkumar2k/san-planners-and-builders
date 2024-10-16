import { createContext, useRef, useState } from "react";
import Img1 from '../assets/gallery8.jpg'

export const Dcontext = createContext(null)


function DataContext(props) {

    const modalRef = useRef(null)
    const [renderImage, setRenderImage] = useState(Img1)


    const renderImg = (img) => {
        setRenderImage(img)
        if(modalRef.current){
            modalRef.current.classList.remove('d-none')
            modalRef.current.classList.add('d-block')
            document.body.classList.add("overflow-hidden")
        }
    }

    const closeRenderedImg = () => {
        if(modalRef.current){
            modalRef.current.classList.remove('d-block')
            modalRef.current.classList.add('d-none')
            document.body.classList.remove("overflow-hidden")
        }
        setRenderImage(null)
    }
  
  
    const data = {modalRef, renderImage, setRenderImage, renderImg, closeRenderedImg}


  return (
    <Dcontext.Provider value={data}>
        {props.children}
    </Dcontext.Provider>
  )
}

export default DataContext