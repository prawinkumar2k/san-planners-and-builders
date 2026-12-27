import React from 'react'
import { whatsappLink } from './whatsapp'

const QUESTIONS = [
  ['Why do I need building plan approval?', 'It lets you build legally, and banks usually ask for it when you apply for a home loan.'],
  ['How long does approval take?', 'An ordinary building approval typically takes about 30–60 working days. The time depends on the authority and on your documents.'],
  ['What is the difference between a DTCP approved and an unapproved plot?', 'An approved layout has been sanctioned by the planning authority. Building and getting a loan on an unapproved plot can be difficult until it is regularised.'],
  ['What is FMB?', 'The Field Measurement Book records the measurements and boundaries of land. It matters when you divide or sell a plot.'],
  ['Which documents do I need?', 'Usually the sale deed, patta, encumbrance certificate (EC), FMB sketch and an ID proof. The list can change depending on your plot.'],
]

const Faq = () => (
  <section className='faq col-11 col-md-10 col-lg-8 col-xl-7 mx-auto my-5'>
    <h2 className='fs-1 fw-bolder text-primary text-center mb-4'>Common questions</h2>
    {QUESTIONS.map(([question, answer]) => (
      <details key={question} data-fx=''>
        <summary>{question}</summary>
        <p>{answer}</p>
      </details>
    ))}
    <div className='text-center mt-4'>
      <a className='btn btn-success rounded-pill fs-5 px-4 fx-pulse' href={whatsappLink()} target='_blank' rel='noreferrer'>
        <i className='bi bi-whatsapp'></i> WhatsApp your plot details
      </a>
    </div>
  </section>
)

export default Faq
