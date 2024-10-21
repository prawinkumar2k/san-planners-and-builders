import { createContext, useRef, useState } from "react";
import Img1 from '../assets/gallery8.jpg'

export const Dcontext = createContext(null)


function DataContext(props) {

    const modalRef = useRef(null)
    const [renderImages, setRenderImages] = useState(Img1)
    const [renderImageIndex, setRenderImageIndex] = useState(0)


    const renderImg = (imgData, i) => {
        setRenderImageIndex(i)
        setRenderImages(imgData)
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
        setRenderImages(null)
    }
  
  
    const data = {modalRef, renderImages, setRenderImages, renderImg, closeRenderedImg, renderImageIndex, setRenderImageIndex}


  return (
    <Dcontext.Provider value={data}>
        {props.children}
    </Dcontext.Provider>
  )
}

export default DataContext