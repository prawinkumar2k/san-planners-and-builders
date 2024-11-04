import React from 'react'
import JohnImg from '../../assets/john.jpg'
import MichaelImg from '../../assets/michael.jpg'
import EmilyImg from '../../assets/emily.jpg'
import { useNavigate } from 'react-router-dom'

const Testimonials = () => {

  const navPage = useNavigate()

    const testimonial = [
        {
          name: "Karthick R",
          title: "Exceptional Service!",
          desc: "SAN have exceeded our expectations with their creativity and attention to detail.",
          rating: 5,
          img: `https://ui-avatars.com/api/?name=Karthick+R&background=36BCFA&color=072e4a`
        },
        {
          name: "Kiruthika M",
          title: "Highly Professional",
          desc: "The team handled every aspect with care, and we're very satisfied with the results.",
          rating: 4,
          img: `https://ui-avatars.com/api/?name=Kiruthika+M&background=36BCFA&color=072e4a`
        },
        {
          name: "Praveen R",
          title: "Creative & Reliable",
          desc: "Their innovative designs brought our vision to life. Highly recommended!",
          rating: 5,
          img: `https://ui-avatars.com/api/?name=Praveen+R&background=36BCFA&color=072e4a`
        }
    ];
      

  return (
    <div className='mt-5'>
        <h2 className='fs-1 text-center text-primary my-3' style={{fontWeight: '900'}}>What Our Clients Say</h2>
        <p className='text-center fs-4 col-11 col-md-10 col-lg-9 col-xl-8 mx-auto' >At SAN Planners & Designers, our clients’ satisfaction is our top priority. Here’s what they have to say about their experience working with us.</p>
        <div className='my-3 d-flex flex-wrap justify-content-center align-items-center testimonial-card-container'>
            {
                testimonial.map((data, i)=>{
                    return(
                            <div className='testimonial-card' key={i}>
                              <div className='testimonial-img-container d-flex justify-content-center align-items-stretch'>
                                <img className='testimonial-img' src={data.img} alt={data.title}/>
                              </div>
                              <div className='p-4'>
                                <div className='d-flex flex-wrap gap-2 align-items-center mb-2'>
                                    <h3 className='text-primary m-0'>{data.name}</h3>
                                    <span className='text-warning fs-4'>
                                    {
                                        (() => {
                                        let stars = [];
                                        for (let i = 1; i <= 5; i++) {
                                            if (data.rating >= i) {
                                            stars.push(<i key={i} className='bi bi-star-fill'></i>);
                                            } else {
                                            stars.push(<i key={i} className='bi bi-star'></i>);
                                            }
                                        }
                                        return stars;
                                        })()
                                    }
                                    </span>

                                </div>
                                <p className='fs-5'>{data.desc}</p>
                              </div>
                            </div>
                    )
                })
            }
        </div>
        <div className='d-flex justify-content-center'>
          
        <button className='btn btn-primary fs-5 px-5 rounded-pill mb-5' onClick={()=>navPage('/projects')}>View Projects</button>
        </div>
    </div>
  )
}

export default Testimonials