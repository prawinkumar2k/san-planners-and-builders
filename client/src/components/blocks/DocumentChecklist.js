import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { whatsappText } from './whatsapp'
import { UI_TA } from '../../locales/taMisc'
import { UI_EN } from '../../locales/uiEn'

// The papers for one service, to tick off and send. Ticks stay on this device only.
const DocumentChecklist = ({ service, documents }) => {
  const { i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const ui = isTa ? UI_TA : UI_EN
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
        {ui.checklistCount.replace('{done}', done).replace('{total}', documents.length)}
      </p>
      <a className='btn btn-sm btn-success rounded-pill' href={whatsappText(message)} target='_blank' rel='noreferrer'>
        <i className='bi bi-whatsapp' aria-hidden='true'></i> {ui.checklistSend}
      </a>
    </>
  )
}

export default DocumentChecklist
