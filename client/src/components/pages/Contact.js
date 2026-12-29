import React, { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { apiRequest } from '../../api'
import { track } from '../../analytics'
import { CONTACT } from '../../content/site'
import { SERVICES } from '../../content/services'
import { whatsappLink } from '../blocks/whatsapp'
import PlotConverter from '../blocks/PlotConverter'
import { UI_TA } from '../../locales/taMisc'

// Same names as the service pages. Keep in step with OPTIONS in server/src/routes/enquiries.js
const CATEGORIES = SERVICES.map((service) => service.enquiry)

const MAP = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d303.4549607007363!2d77.58468699240515!3d11.27948553680099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba96d880618826d%3A0x7b06a1c794d65962!2sSAN%20TECHNOVATION!5e1!3m2!1sen!2sin!4v1728883631596!5m2!1sen!2sin'

const EMPTY = { name: '', contact: '', email: '', city: '', village: '', option: '', plotSize: '', timeline: '', message: '', website: '' }

function validate(form, isTa) {
  const e = isTa ? UI_TA.contactErrors : null
  const errors = {}
  if (!form.name.trim()) errors.name = e ? e.name : 'Enter your name.'
  if (!/^\+?[\d\s()-]{10,20}$/.test(form.contact.trim()) || form.contact.replace(/\D/g, '').length < 10) errors.contact = e ? e.contact : 'Enter a phone number with at least 10 digits.'
  if (form.email.trim() && !/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/.test(form.email.trim())) errors.email = e ? e.email : 'Check the email address.'
  if (!form.city.trim()) errors.city = e ? e.city : 'Enter your city or town.'
  if (!form.option) errors.option = e ? e.option : 'Choose a category.'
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
  const { t } = useTranslation()
  const [show, setShow] = useState(false)
  if (show) return <iframe title='Map to our office' src={MAP} height='240' referrerPolicy='no-referrer-when-downgrade'></iframe>
  return (
    <button type='button' className='sp-map-load' onClick={() => setShow(true)}>
      <i className='bi bi-map' aria-hidden='true'></i>
      <strong>{t('contact.showMap')}</strong>
      <small>{t('contact.mapNote')}</small>
    </button>
  )
}

const Contact = () => {
  const { t, i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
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
    const found = validate(form, isTa)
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
      <p className='sp-lead text-center'>{t('contact.lead')}</p>
      <div className='sp-contact'>
        <section className='sp-contact-info'>
          <h2>{t('contact.getInTouch')}</h2>
          <ul>
            <li><i className='bi bi-telephone-fill' aria-hidden='true'></i><span>{CONTACT.phones.map(([text, tel, label], i) => <a key={tel} href={`tel:${tel}`}>{text} <small>({isTa ? UI_TA.phoneLabels[i] : label})</small></a>)}</span></li>
            <li><i className='bi bi-whatsapp' aria-hidden='true'></i><a href={whatsappLink()} target='_blank' rel='noreferrer'>{t('contact.whatsapp')}</a></li>
            <li><i className='bi bi-envelope-fill' aria-hidden='true'></i><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><i className='bi bi-geo-alt-fill' aria-hidden='true'></i><span>{isTa ? UI_TA.address : CONTACT.address}</span></li>
            <li><i className='bi bi-clock-fill' aria-hidden='true'></i><span>{isTa ? UI_TA.hours : CONTACT.hours}</span></li>
          </ul>
          <h3>{t('contact.readyTitle')}</h3>
          <p>{t('contact.readyText')}</p>
          <OfficeMap />
        </section>

        <form className='sp-contact-form' noValidate onSubmit={submit}>
          <h2>{t('contact.formTitle')}</h2>
          <p>{t('contact.requiredNote')}</p>
          <Field id='name' label={t('contact.name')} required maxLength='100' autoComplete='name' {...shared} />
          <Field id='contact' label={t('contact.phone')} type='tel' required maxLength='30' autoComplete='tel' {...shared} />
          <Field id='email' label={t('contact.email')} type='email' maxLength='150' autoComplete='email' {...shared} />
          <Field id='city' label={t('contact.city')} required maxLength='100' autoComplete='address-level2' {...shared} />
          <Field id='village' label={t('contact.village')} maxLength='100' {...shared} />
          <Field id='option' label={t('contact.service')} required {...shared}>
            <option value='' disabled>{t('contact.chooseCategory')}</option>
            {SERVICES.map((service) => (
              <option key={service.enquiry} value={service.enquiry}>
                {t(`services.${service.path}.0`, { defaultValue: service.name })}
              </option>
            ))}
          </Field>
          <Field id='plotSize' label={t('contact.plotSize')} maxLength='50' placeholder={t('contact.plotPlaceholder')} {...shared} />
          <Field id='timeline' label={t('contact.timeline')} {...shared}>
            <option value=''>{t('contact.notDecided')}</option>
            <option value='This month'>{t('contact.thisMonth')}</option>
            <option value='Within 3 months'>{t('contact.threeMonths')}</option>
            <option value='Later'>{t('contact.later')}</option>
          </Field>
          <Field id='message' label={t('contact.message')} rows='4' maxLength='2000' {...shared} />

          {/* Left empty by people, filled by form-spamming bots */}
          <div className='sp-hp' aria-hidden='true'>
            <label>Website<input name='website' tabIndex='-1' autoComplete='off' value={form.website} onChange={change} /></label>
          </div>

          <p className='small'>{t('contact.privacyPrefix')}<Link to='/privacy-policy'>{t('contact.privacyLink')}</Link>.</p>
          <button type='submit' className='btn btn-primary rounded-pill px-4 fs-5' disabled={status.state === 'sending'}>
            {status.state === 'sending' ? t('contact.sending') : t('contact.send')}
          </button>
          <div aria-live='polite' className='mt-3'>
            {status.state === 'sent' && <div className='alert alert-success'>{t('contact.sent')}</div>}
            {status.state === 'failed' && <div className='alert alert-danger'>{status.message}{isTa ? UI_TA.contactFailSuffix : '. Your details are still in the form. Please call or '}<a href={whatsappLink()} target='_blank' rel='noreferrer'>{t('contact.whatsapp')}</a>.</div>}
          </div>
        </form>
      </div>
      <PlotConverter />
    </div>
  )
}

export default Contact
