import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ZONE_GROUPS } from '../../content/site'
import { ZONES_TA } from '../../locales/taMisc'
import { ZONES } from '../../content/zones'

function ServiceZones() {
    const { t, i18n } = useTranslation()
    const isTa = i18n.language === 'ta'

    const zones = isTa ? ZONES_TA : ZONES
    const corpList = zones.corporation
    const muniList = zones.municipalities
    const dtcpList = zones.dtcp
    const talukList = zones.taluks
    const unionList = zones.unions
    const sroList = zones.sro
    const tpList = zones.townPanchayats
    const villageList = zones.villages

  return (
    <div style={{minHeight: '70vh'}}>
      <div className='sp-wrap text-center'>
        <p className='sp-lead text-center mx-auto'>{t('zonesPage.leadStart')}</p>
        <nav className='sp-chips' aria-label={isTa ? 'பட்டியலுக்குச் செல்ல' : 'Jump to a list'}>
          {ZONE_GROUPS.map(([title, id]) => <Link key={id} to={`/service-zones#${id}`}>{t(`zonesPage.groups.${id}`, { defaultValue: title })}</Link>)}
        </nav>
      </div>
        <div className='sp-wrap sp-zones'>
                <div className='sp-zone'>
                    <h2 className='sp-zone-title' id='corporation'>{t('zonesPage.groups.corporation')}</h2>
                    <ul>
                        {corpList.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
                <div className='sp-zone'>
                    <h2 className='sp-zone-title' id='municipality'>{t('zonesPage.groups.municipality')}</h2>
                    <ul>
                        {muniList.map((mItem, i) => <li key={i}>{mItem}</li>)}
                    </ul>
                </div>
                <div className='sp-zone'>
                    <h2 className='sp-zone-title' id='dtcp-offices'>{t('zonesPage.groups.dtcp-offices')}</h2>
                    <ul>
                        {dtcpList.map((Item, i) => <li key={i}>{Item}</li>)}
                    </ul>
                </div>
                <div className='sp-zone'>
                    <h2 className='sp-zone-title' id='taluka'>{t('zonesPage.groups.taluka')}</h2>
                    <ul>
                        {talukList.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
                <div className='sp-zone'>
                    <h2 className='sp-zone-title' id='union-offices'>{t('zonesPage.groups.union-offices')}</h2>
                    <ul>
                        {unionList.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
            <div className='sp-zone'>
                <h2 className='sp-zone-title' id='sub-registrar'>{t('zonesPage.groups.sub-registrar')}</h2>
                <ul>
                    {sroList.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            </div>
            <div className='sp-zone'>
                <h2 className='sp-zone-title' id='town-panchayats'>{t('zonesPage.groups.town-panchayats')}</h2>
                <ul>
                    {tpList.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            </div>
            <div className='sp-zone'>
                <h2 className='sp-zone-title' id='villages'>{t('zonesPage.groups.villages')}</h2>
                <ul>
                    {villageList.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            </div>
        </div>
    </div>
  )
}

export default ServiceZones