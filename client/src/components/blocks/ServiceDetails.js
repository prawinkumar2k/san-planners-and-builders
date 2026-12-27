import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { whatsappLink } from './whatsapp'

const LAND = ['Sale deed', 'Patta / chitta', 'Encumbrance certificate (EC)', 'ID proof']

// option must match a category in the contact form
const SERVICES = {
  '/blueprint-approvals': { name: 'Blueprint Approval', option: 'Blueprint Approvals', steps: ['Check plot and documents', 'Draw the plan', 'File the application', 'Follow up until sanction'], documents: [...LAND, 'FMB sketch'] },
  '/dtcp-layout': { name: 'DTCP Layout', option: 'DTCP Layouts & Approvals', steps: ['Survey the land', 'Design the layout', 'Submit for scrutiny', 'Follow up until approval'], documents: [...LAND, 'FMB sketch', 'Topo sketch'] },
  '/design': { name: 'Design', option: '3D & 2D Designs', steps: ['Understand your needs', 'Floor plan', '3D views', 'Revisions and final drawings'], documents: ['Plot measurements', 'Room requirements', 'Reference pictures', 'Budget range'] },
  '/design-2d': { name: '2D Design', option: '3D & 2D Designs', steps: ['Understand your needs', 'Draft layout', 'Revise with you', 'Final drawings'], documents: ['Plot measurements', 'Room requirements', 'Vastu preferences'] },
  '/design-3d': { name: '3D Design', option: '3D & 2D Designs', steps: ['Start from the floor plan', 'Model the building', 'Choose materials and colours', 'Final renders'], documents: ['Approved or draft plan', 'Reference pictures', 'Colour preferences'] },
  '/structural-design': { name: 'Structural Design', option: 'Structural Designs', steps: ['Study the plan', 'Check soil and loads', 'Design foundation, columns and beams', 'Hand over drawings'], documents: ['Architectural plan', 'Number of floors', 'Soil report, if available'] },
  '/construction': { name: 'Construction', option: 'Construction', steps: ['Scope and budget', 'Schedule', 'Site supervision', 'Quality check and handover'], documents: ['Approved plan', 'Structural drawings', 'Estimate or budget'] },
  '/estimation': { name: 'Estimation', option: 'Estimation & Costing', steps: ['Study drawings', 'Measure quantities', 'Price materials and labour', 'Explain the estimate'], documents: ['Floor plan', 'Built-up area', 'Finish preferences'] },
  '/documentation': { name: 'Documentation', option: 'Document', steps: ['Understand the deal', 'Collect records', 'Prepare the papers', 'Hand over'], documents: LAND },
  '/fmb': { name: 'FMB Sub-division', option: 'FMB (Sub Division)', steps: ['Check records', 'Measure the land', 'Apply for sub-division', 'Follow up until updated'], documents: [...LAND, 'Existing FMB sketch'] },
}

const ServiceDetails = () => {
  const { pathname } = useLocation()
  const service = SERVICES[pathname]
  if (!service) return null

  return (
    <section className='service-details col-11 col-md-10 col-lg-9 col-xl-8 mx-auto my-5' key={pathname}>
      <h2 className='fs-2 fw-bolder text-primary text-center'>How {service.name} works</h2>
      <ol className='service-steps'>
        {service.steps.map((step) => <li key={step} data-fx=''>{step}</li>)}
      </ol>
      <div className='service-docs' data-fx=''>
        <h3 className='fs-4 fw-bold text-primary'>Keep these ready</h3>
        <ul>
          {service.documents.map((doc) => <li key={doc}><i className='bi bi-check-circle-fill'></i> {doc}</li>)}
        </ul>
        <small>This is a typical list. We confirm the exact one after seeing your plot details.</small>
      </div>
      <div className='d-flex flex-wrap gap-3 justify-content-center mt-4'>
        <a className='btn btn-success rounded-pill fs-5 px-4 fx-pulse' href={whatsappLink(service.name)} target='_blank' rel='noreferrer'>
          <i className='bi bi-whatsapp'></i> WhatsApp your plot details
        </a>
        <Link className='btn btn-primary rounded-pill fs-5 px-4' to={`/contact?service=${encodeURIComponent(service.option)}`}>Send an enquiry</Link>
      </div>
    </section>
  )
}

export default ServiceDetails
