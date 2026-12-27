import React from 'react'
import { CONTACT } from '../../content/site'

const PrivacyPolicy = () => (
  <div className='sp-wrap'>
    <p className='sp-lead'>SAN Planners & Designers respects your privacy. This page explains what happens to the details you send us.</p>

    <h2>What we collect</h2>
    <p>The enquiry form collects your name, contact number, city or town, and the service you need. Email address, village, plot size, start time and message are optional.</p>

    <h2>How we use it</h2>
    <p>Your enquiry is sent to our office email so that we can reply and provide services. This website does not keep a database of enquiries. We do not share your details with third parties without your consent.</p>

    <h2>Other services this site uses</h2>
    <p>The site loads a map from Google Maps, fonts from Google Fonts and icons from the jsDelivr network. Those providers may receive technical details such as your IP address. Links to WhatsApp, Instagram and Facebook open those services, which have their own policies.</p>

    <h2>Changes</h2>
    <p>We may update this policy. Changes appear on this page.</p>

    <h2>Contact us</h2>
    <p>
      Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br />
      Phone: {CONTACT.phones.map(([text]) => text).join(' | ')}<br />
      Address: SAN Planners & Designers, {CONTACT.address}
    </p>
  </div>
)

export default PrivacyPolicy
