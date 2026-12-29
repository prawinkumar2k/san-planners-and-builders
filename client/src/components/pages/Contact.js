import React, { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { apiRequest } from '../../api'
import { track } from '../../analytics'
import { CONTACT } from '../../content/site'
import { SERVICES } from '../../content/services'
import { whatsappLink } from '../blocks/whatsapp'
import PlotConverter from '../blocks/PlotConverter'

// Same names as the service pages. Keep in step with OPTIONS in server/src/routes/enquiries.js
const CATEGORIES = SERVICES.map((service) => service.enquiry)

const MAP = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d303.4549607007363!2d77.58468699240515!3d11.27948553680099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba96d880618826d%3A0x7b06a1c794d65962!2sSAN%20TECHNOVATION!5e1!3m2!1sen!2sin!4v1728883631596!5m2!1sen!2sin'

const EMPTY = { name: '', contact: '', email: '', city: '', village: '', option: '', plotSize: '', timeline: '', message: '', website: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Enter your name.'
  if (!/^\+?[\d\s()-]{10,20}$/.test(form.contact.trim()) || form.contact.replace(/\D/g, '').length < 10) errors.contact = 'Enter a phone number with at least 10 digits.'
  if (form.email.trim() && !/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/.test(form.email.trim())) errors.email = 'Check the email address.'
  if (!form.city.trim()) errors.city = 'Enter your city or town.'
  if (!form.option) errors.option = 'Choose a category.'
  return errors
}

// Defined outside Contact so inputs keep focus while typing
const Field = ({ id, label, form, errors, change, required, children, ...input }) => {
  const props = {
    id: `enq-${id}`, name: id, value: form[id], onChange: change, required,
    className: `${children ? 'form-select' : 'form-control'} ${errors[id] ? 'is-invalid' : ''}`,
    'aria-invalid': errors[id] ? true : undefined,
    'aria-describedby': errors[id] ? `enq-${id}-error` : undefined,
    ...input,
  }
  return (
    <div className='mb-3'>
      <label htmlFor={props.id} className='form-label'>{label}{required && <span aria-hidden='true'> *</span>}</label>
      {children ? <select {...props}>{children}</select> : input.rows ? <textarea {...props} /> : <input {...props} />}
      {errors[id] && <div className='invalid-feedback' id={`enq-${id}-error`}>{errors[id]}</div>}
    </div>
  )
}

// Google Maps is heavy and sets its own cookies, so it loads only when asked for
const OfficeMap = () => {
  const [show, setShow] = useState(false)
  if (show) return <iframe title='Map to our office' src={MAP} height='240' referrerPolicy='no-referrer-when-downgrade'></iframe>
  return (
    <button type='button' className='sp-map-load' onClick={() => setShow(true)}>
      <i className='bi bi-map' aria-hidden='true'></i>
      <strong>Show the map</strong>
      <small>Loads Google Maps, which may set cookies</small>
    </button>
  )
}

const Contact = () => {
  const [searchParams] = useSearchParams()
  const preset = CATEGORIES.includes(searchParams.get('service')) ? searchParams.get('service') : ''
  const [form, setForm] = useState({ ...EMPTY, option: preset })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle' })

  const change = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      setStatus({ state: 'idle' })
      document.getElementById(`enq-${first}`)?.focus()
      return
    }
    setStatus({ state: 'sending' })
    try {
      await apiRequest('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      track('enquiry_sent', { service: form.option })
      setForm(EMPTY)
      setStatus({ state: 'sent' })
    } catch (error) {
      // A network failure has a technical message that means nothing to a visitor
      setStatus({ state: 'failed', message: error.name === 'Error' ? error.message : 'We could not reach our server' })
    }
  }

  const shared = { form, errors, change }

  return (
    <div className='sp-wrap'>
      <p className='sp-lead text-center'>Tell us about your plot and what you want to build. We will explain which services and documents you need.</p>
      <div className='sp-contact'>
        <section className='sp-contact-info'>
          <h2>Get in touch</h2>
          <ul>
            <li><i className='bi bi-telephone-fill' aria-hidden='true'></i><span>{CONTACT.phones.map(([text, tel, label]) => <a key={tel} href={`tel:${tel}`}>{text} <small>({label})</small></a>)}</span></li>
            <li><i className='bi bi-whatsapp' aria-hidden='true'></i><a href={whatsappLink()} target='_blank' rel='noreferrer'>WhatsApp us</a></li>
            <li><i className='bi bi-envelope-fill' aria-hidden='true'></i><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><i className='bi bi-geo-alt-fill' aria-hidden='true'></i><span>{CONTACT.address}</span></li>
            <li><i className='bi bi-clock-fill' aria-hidden='true'></i><span>{CONTACT.hours}</span></li>
          </ul>
          <h3>Keep these ready</h3>
          <p>Location, plot size, patta or survey number, what you plan to build and when you want to start.</p>
          <OfficeMap />
        </section>

        <form className='sp-contact-form' noValidate onSubmit={submit}>
          <h2>Send an enquiry</h2>
          <p>Fields marked * are required.</p>
          <Field id='name' label='Full name' required maxLength='100' autoComplete='name' {...shared} />
          <Field id='contact' label='Contact number' type='tel' required maxLength='30' autoComplete='tel' {...shared} />
          <Field id='email' label='Email address' type='email' maxLength='150' autoComplete='email' {...shared} />
          <Field id='city' label='City or town' required maxLength='100' autoComplete='address-level2' {...shared} />
          <Field id='village' label='Village' maxLength='100' {...shared} />
          <Field id='option' label='Service' required {...shared}>
            <option value='' disabled>Choose a category</option>
            {SERVICES.map((service) => <option key={service.enquiry} value={service.enquiry}>{service.name}</option>)}
          </Field>
          <Field id='plotSize' label='Plot size' maxLength='50' placeholder='e.g. 30 x 40 ft or 3 cents' {...shared} />
          <Field id='timeline' label='When do you plan to start?' {...shared}>
            <option value=''>Not decided</option>
            <option>This month</option>
            <option>Within 3 months</option>
            <option>Later</option>
          </Field>
          <Field id='message' label='Message' rows='4' maxLength='2000' {...shared} />

          {/* Left empty by people, filled by form-spamming bots */}
          <div className='sp-hp' aria-hidden='true'>
            <label>Website<input name='website' tabIndex='-1' autoComplete='off' value={form.website} onChange={change} /></label>
          </div>

          <p className='small'>We use these details only to reply to your enquiry. See our <Link to='/privacy-policy'>privacy policy</Link>.</p>
          <button type='submit' className='btn btn-primary rounded-pill px-4 fs-5' disabled={status.state === 'sending'}>
            {status.state === 'sending' ? 'Sending…' : 'Send enquiry'}
          </button>
          <div aria-live='polite' className='mt-3'>
            {status.state === 'sent' && <div className='alert alert-success'>Enquiry sent. We will get back to you soon.</div>}
            {status.state === 'failed' && <div className='alert alert-danger'>{status.message}. Your details are still in the form. Please call or <a href={whatsappLink()} target='_blank' rel='noreferrer'>WhatsApp us</a>.</div>}
          </div>
        </form>
      </div>
      <PlotConverter />
    </div>
  )
}

export default Contact
