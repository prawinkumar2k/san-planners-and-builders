import React from 'react'
import { useTranslation } from 'react-i18next'
import { CONTACT } from '../../content/site'
import { PRIVACY_EN } from '../../content/privacy'
import { PRIVACY_TA, UI_TA } from '../../locales/taMisc'

const PrivacyPolicy = () => {
  const { i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const text = isTa ? PRIVACY_TA : PRIVACY_EN

  return (
    <div className='sp-wrap sp-reading'>
      <p className='sp-lead text-center mx-auto'>{text.lead}</p>
      {text.sections.map(([title, paragraphs]) => (
        <React.Fragment key={title}>
          <h2>{title}</h2>
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </React.Fragment>
      ))}
      <h2>{text.otherTitle}</h2>
      <ul>{text.otherList.map((item) => <li key={item}>{item}</li>)}</ul>
      <h2>{text.keepTitle}</h2>
      <p>{text.keepText}</p>
      <h2>{text.changesTitle}</h2>
      <p>{text.changesText}</p>
      <h2>{text.contactTitle}</h2>
      <p>
        {text.emailLabel}: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br />
        {text.phoneLabel}: {CONTACT.phones.map(([number]) => number).join(' | ')}<br />
        {text.addressLabel}: {text.businessName}, {isTa ? UI_TA.address : CONTACT.address}
      </p>
    </div>
  )
}

export default PrivacyPolicy
