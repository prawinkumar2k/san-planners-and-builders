import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { whatsappText } from './whatsapp'
import { UI_TA } from '../../locales/taMisc'

// The papers for one service, to tick off and send. Ticks stay on this device only.
const DocumentChecklist = ({ service, documents }) => {
  const { i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const [have, setHave] = useState([])
  const toggle = (doc) => setHave((list) => (list.includes(doc) ? list.filter((d) => d !== doc) : [...list, doc]))
  const missing = documents.filter((doc) => !have.includes(doc))
  const done = documents.length - missing.length
  const message = [
    `Hello SAN Planners & Building Designs, I am asking about ${service}.`,
    `Papers I have: ${documents.filter((doc) => have.includes(doc)).join(', ') || 'none yet'}`,
    `Papers I do not have: ${missing.join(', ') || 'none'}`,
  ].join('\n')

  return (
    <>
      <ul className='sp-checklist'>
        {documents.map((doc) => (
          <li key={doc}><label><input type='checkbox' checked={have.includes(doc)} onChange={() => toggle(doc)} /> <span>{doc}</span></label></li>
        ))}
      </ul>
      <p className='small mb-2' aria-live='polite'>
        {isTa ? UI_TA.checklistCount(done, documents.length) : `Tick what you have: ${done} of ${documents.length} ready.`}
      </p>
      <a className='btn btn-sm btn-success rounded-pill' href={whatsappText(message)} target='_blank' rel='noreferrer'>
        <i className='bi bi-whatsapp' aria-hidden='true'></i> {isTa ? UI_TA.checklistSend : 'Send my list'}
      </a>
    </>
  )
}

export default DocumentChecklist
