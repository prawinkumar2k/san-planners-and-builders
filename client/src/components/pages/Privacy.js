import React from 'react'
import { useTranslation } from 'react-i18next'
import { CONTACT } from '../../content/site'
import { PRIVACY_TA, UI_TA } from '../../locales/taMisc'

const PrivacyPolicy = () => {
  const { i18n } = useTranslation()
  const isTa = i18n.language === 'ta'

  if (isTa) {
    return (
      <div className='sp-wrap sp-reading'>
        <p className='sp-lead text-center mx-auto'>{PRIVACY_TA.lead}</p>
        {PRIVACY_TA.sections.map(([title, paragraphs]) => (
          <React.Fragment key={title}>
            <h2>{title}</h2>
            {paragraphs.map((text) => <p key={text}>{text}</p>)}
          </React.Fragment>
        ))}
        <h2>{PRIVACY_TA.otherTitle}</h2>
        <ul>{PRIVACY_TA.otherList.map((item) => <li key={item}>{item}</li>)}</ul>
        <h2>{PRIVACY_TA.keepTitle}</h2>
        <p>{PRIVACY_TA.keepText}</p>
        <h2>{PRIVACY_TA.changesTitle}</h2>
        <p>{PRIVACY_TA.changesText}</p>
        <h2>{PRIVACY_TA.contactTitle}</h2>
        <p>
          {PRIVACY_TA.emailLabel}: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br />
          {PRIVACY_TA.phoneLabel}: {CONTACT.phones.map(([text]) => text).join(' | ')}<br />
          {PRIVACY_TA.addressLabel}: SAN பிளானர்ஸ் & பில்டிங் டிசைன்ஸ், {UI_TA.address}
        </p>
      </div>
    )
  }

  return (
    <div className='sp-wrap sp-reading'>
      <p className='sp-lead text-center mx-auto'>This page explains what happens to the details you give SAN Planners & Building Designs through this website.</p>

      <h2>What we collect</h2>
      <p>The enquiry form asks for your name, contact number, city or town and the service you need. Email address, village, plot size, planned start time and message are optional.</p>
      <p>Our web server also receives technical details such as your IP address. It uses the address for a short time to limit repeated form submissions. The company hosting the website may keep its own access logs.</p>

      <h2>How we use it</h2>
      <p>We use your details to reply to you and to provide the service you ask about.</p>

      <h2>How it reaches us and where it is kept</h2>
      <p>The website sends your enquiry to our office by email. This website does not keep a database of enquiries. The email stays in our office mailbox, which is run by our email provider.</p>

      <h2>Cookies</h2>
      <p>This website does not set its own cookies and does not use advertising or visitor tracking tools.</p>

      <h2>Other services</h2>
      <ul>
        <li>If visit counting is switched on, Google Analytics runs only after you allow it, and receives no names, numbers or messages.</li>
        <li>Icons and fonts load from the jsDelivr network, which receives technical details such as your IP address.</li>
        <li>The office map loads from Google Maps only when you choose to show it. Google may then set cookies.</li>
        <li>Links to WhatsApp, Instagram, Facebook and Google Maps open those services, which have their own policies.</li>
      </ul>

      <h2>How long we keep it, and your choices</h2>
      <p>Contact us if you want to know what we hold from your enquiry, or want it corrected or deleted.</p>

      <h2>Changes</h2>
      <p>We may update this policy. Changes appear on this page.</p>

      <h2>Contact us</h2>
      <p>
        Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br />
        Phone: {CONTACT.phones.map(([text]) => text).join(' | ')}<br />
        Address: SAN Planners & Building Designs, {CONTACT.address}
      </p>
    </div>
  )
}

export default PrivacyPolicy
