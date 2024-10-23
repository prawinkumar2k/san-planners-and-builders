import React from 'react'
import BImg from '../../assets/projects/blueprint/img8.jpg'
import DImg from '../../assets/projects/DTCP/Img1.jpg'
import InImg from '../../assets/projects/interior/Img2.jpg'
import ExImg from '../../assets/projects/exterior/Img3.jpg'
import D2Img from '../../assets/projects/2d/Img2.jpg'
import FImg from '../../assets/projects/FMB/Img1.jpg'
import { useNavigate } from 'react-router-dom'

const ProjectsBlock = () => {

    const navPage = useNavigate()

    const projectCategories = [
        {
          title: "Blueprint",
          description: "Precision-driven and carefully crafted, our blueprints lay the foundation for successful and efficient construction projects.",
          icon: `text_compare`,
          path: '/project-blueprint',
          img: BImg
        },
        {
          title: "DTCP",
          description: "Compliance and creativity combine in our DTCP-approved designs, ensuring both regulatory approval and aesthetic appeal.",
          icon: 'space_dashboard',
          path: '/project-dtcp',
          img: DImg
        },
        {
          title: "Interior Designing",
          description: "From concept to completion, we create functional, beautiful interiors that reflect the client's personality and lifestyle.",
          icon: 'room_preferences',
          path: '/project-interior',
          img: InImg
        },
        {
          title: "Exterior Designing",
          description: "Transforming exteriors into visually stunning and welcoming spaces, combining functionality with aesthetic charm.",
          icon: 'house_siding',
          path: '/project-exterior',
          img: ExImg
        },
        {
          title: "2D Design",
          description: "High-quality 2D models and visualizations that bring design concepts to life, allowing clients to envision the final outcome.",
          icon: `2d`,
          path: '/project-3d',
          img: D2Img
        },
        {
          title: "FMD",
          description: "Precise and official land measurement records to support legal, regulatory, and planning processes.",
          icon: `article`,
          path: '/project-fmb',
          img: FImg
        }
    ];

  return (
    <div className='mt-5'>
        <h2 className='fs-1 text-center text-primary my-3' style={{fontWeight: '900'}}>Our Work</h2>
        <p className='text-center fs-4 col-11 col-md-10 col-lg-9 col-xl-8 mx-auto' >At SAN Planners & Designers, our portfolio showcases the passion and expertise behind every project. Take a look at some of our featured work that highlights our commitment to excellence.</p>
        {/* <div className='d-flex flex-wrap justify-content-center align-items-center'>
            {
                projectCategories.map((project, i)=>{
                    return(
                        <div className='service-card m-3 col-11 col-md-8 col-lg-4 col-xl-3' key={i} onClick={()=>navPage(project.path)} role='button'>
                            <div className='p-4'>
                                <h3 className='service-card-title text-primary fw-bolder fs-3'>{project.title}</h3>
                                <p className='service-card-desc m-0 fs-5' style={{textAlign: 'justify'}}>{project.description}</p>
                            </div>
                            <div className='w-100 service-card-img-layer-container'>
                                <div className='service-card-img-layer1'></div>
                                <div className='service-card-img-layer2'></div>
                                <div className='service-card-img-layer4' style={{background: `url(${project.img})`}}>
                                </div>
                            </div>
                        </div>
                    )
                })
            }
        </div> */}

        <div className='d-flex flex-wrap justify-content-center align-items-center col-11 col-md-10 col-lg-10 col-xl-8 mx-auto'>
        {
            projectCategories.map((project, i)=>{
                return(
                    <div className='m-3'>
                        <div className='projects-galler-card' key={i} role='button' onClick={()=>navPage(project.path)}>
                            <div className='layer-a'></div>
                            <div className='layer-b'></div>
                            <div className='layer-c'>
                                <div className='layer-c-outer w-100 h-100'>
                                    <img className='w-100 h-100 layer-c-img' src={project.img} alt={project.title} />
                                    <div className='layer-c-inner text-end p-2 w-100'>
                                        <p className='text-light' style={{textAlign: 'justify'}}>{project.description}</p>
                                    </div>   
                                </div>
                            </div>
                        </div>
                        <h3 className='fw-bolder'>{project.title}</h3>
                    </div>
                )
            })
        }
        </div>
    </div>

  )
}

export default ProjectsBlock