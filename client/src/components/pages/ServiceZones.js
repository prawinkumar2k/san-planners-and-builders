import React from 'react'
import { Link } from 'react-router-dom'
import { ZONE_GROUPS } from '../../content/site'

function ServiceZones() {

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



  return (
    <div style={{minHeight: '70vh'}}>
      <div className='sp-wrap text-center'>
        <p className='sp-lead text-center mx-auto'>SAN is based in Perundurai and serves Erode district and nearby areas. The places below are part of our coverage. Ask us if yours is not listed. See the <Link to='/services'>services we offer</Link>, such as <Link to='/services#blueprint-approvals'>building plan approval</Link> and <Link to='/services#dtcp-layout'>DTCP layouts</Link>.</p>
        <nav className='sp-chips' aria-label='Jump to a list'>
          {ZONE_GROUPS.map(([title, id]) => <Link key={id} to={`/service-zones#${id}`}>{title}</Link>)}
        </nav>
      </div>
        <div className='sp-wrap sp-zones'>
                <div className='sp-zone'>
                    <h2 className='sp-zone-title' id='corporation'>Corporation</h2>
                    <ul>
                        <li>Erode</li>
                    </ul>
                </div>
                <div className='sp-zone'>
                    <h2 className='sp-zone-title' id='municipality'>Municipality</h2>
                    <ul>
                        {
                            municipalities.map((mItem, i)=>{
                                return(
                                    <li key={i}>{mItem}</li>
                                )
                            })
                        }
                    </ul>
                </div>
                <div className='sp-zone'>
                    <h2 className='sp-zone-title' id='dtcp-offices'>DTCP District Offices</h2>
                    <ul>
                        {
                            DTCPDistrictOffice.map((Item, i)=>{
                                return(
                                    <li key={i}>{Item}</li>
                                )
                            })
                        }
                    </ul>
                </div>
                <div className='sp-zone'>
                    <h2 className='sp-zone-title' id='taluka'>Taluka</h2>
                    <ul>
                        {
                            Thaluks.map((item, i)=>{
                                return(
                                    <li key={i}>{item}</li>
                                )
                            })
                        }
                    </ul>
                </div>
                <div className='sp-zone'>
                    <h2 className='sp-zone-title' id='union-offices'>Union Offices</h2>
                    <ul>
                        {
                            Unions.map((item, i)=>{
                                return(
                                    <li key={i}>{item}</li>
                                )
                            })
                        }
                    </ul>
                </div>
            <div className='sp-zone'>
                <h2 className='sp-zone-title' id='sub-registrar'>Sub-Registrar Offices</h2>
                <ul>
                    {
                        subRegistrar.map((item, i)=>{
                            return(
                                <li key={i}>{item}</li>
                            )
                        })
                    }
                </ul>
            </div>
            <div className='sp-zone'>
                <h2 className='sp-zone-title' id='town-panchayats'>Town Panchayats</h2>
                <ul>
                    {
                        townPanchayats.map((item, i)=>{
                            return(
                                <li key={i}>{item}</li>
                            )
                        })
                    }
                </ul>
            </div>
            <div className='sp-zone'>
                <h2 className='sp-zone-title' id='villages'>Villages</h2>
                <ul>
                    {
                        villages.map((item, i)=>{
                            return(
                                <li key={i}>{item}</li>
                            )
                        })
                    }
                </ul>
            </div>
        </div>
    </div>
  )
}

export default ServiceZones