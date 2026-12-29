import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ZONE_GROUPS } from '../../content/site'
import { ZONES_TA } from '../../locales/taMisc'

function ServiceZones() {
    const { t, i18n } = useTranslation()
    const isTa = i18n.language === 'ta'

    const municipalities = [
        'Gobichettipalayam',
        'Bhavani',
        'Sathyamangalam'
    ]

    const DTCPDistrictOffice = [
        'Erode',
        'Tiruppur',
        'Coimbatore',
        'Salem',
        'Namakkal'
    ]

    const Thaluks = [
        'Perundurai',
        'Gobichettipalayam',
        'Bhavani',
        'Sathyamangalam',
        'Anthiyur',
        'Erode',
        'Uthukuli'
    ]

    const subRegistrar = [
        'Perundurai',
        'Chennimalai',
        'Thingalur',
        'Uthukuli',
        'Erode - Joint I',
        'Sathyamangalam',
        'Kavindapadi',
        'Anthiyur',
        'Thookanaickenpalayam',
        'Gobi - Joint I',
        'Gobi - Joint II',
        'Kunnathur',
        'Kangeyam',
        'Avinashi'
    ]

    const Unions = [
        'Perundurai',
        'Uthukuli',
        'Chennimalai',
        'Gobichettipalayam',
        'Bhavani',
        'Sangagiri',
    ]

    const townPanchayats = [
        'Perundurai',
        'Karumandi Chellipalayam',
        'Chennimalai',
        'Appakudal',
        'Kanjikoil',
        'Pethampalayam',
        'Salangapalayam',
        'Kolappalur',
        'Lakkampatti',
        'Athani',
        'Anthiyur',
        'Nasiyanur',
        'Chithode',
        'Ariyappampalayam'
    ]

    const villages = [
        'Kambiliyampatti',
        'Vijayapuri (Vijayamangalam)',
        'Mettupudur',
        'Moongil Palayam',
        'Sullipalayam',
        'Seenapuram',
        'Pattakaranpalayam',
        'Pappampalayam',
        'Thiruvachi',
        'Ponmudi',
        'Nadupatti',
        'Vellaraveli',
        'Ingur',
        'Mukasipidariyur',
        'Siruvalur',
        'Kavindapadi'
    ]



    const corpList = isTa ? ZONES_TA.corporation : ['Erode']
    const muniList = isTa ? ZONES_TA.municipalities : municipalities
    const dtcpList = isTa ? ZONES_TA.dtcp : DTCPDistrictOffice
    const talukList = isTa ? ZONES_TA.taluks : Thaluks
    const unionList = isTa ? ZONES_TA.unions : Unions
    const sroList = isTa ? ZONES_TA.sro : subRegistrar
    const tpList = isTa ? ZONES_TA.townPanchayats : townPanchayats
    const villageList = isTa ? ZONES_TA.villages : villages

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