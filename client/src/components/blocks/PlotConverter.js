import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { UI_TA } from '../../locales/taMisc'

// Square feet in one of each unit
const UNITS = [
  ['sqft', 'Square feet', 1],
  ['sqm', 'Square metres', 10.7639104],
  ['cent', 'Cents', 435.6],
  ['ground', 'Grounds', 2400],
  ['acre', 'Acres', 43560],
]

const show = (n) => n.toLocaleString('en-IN', { maximumFractionDigits: 3 })

const PlotConverter = () => {
  const { i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const [value, setValue] = useState('3')
  const [unit, setUnit] = useState('cent')
  const number = Number(value)
  const sqft = value !== '' && number > 0 ? number * UNITS.find(([id]) => id === unit)[2] : 0
  const scale = sqft ? Math.min(1.15, Math.max(0.55, 0.45 + Math.log10(sqft + 10) * 0.14)) : 0.55

  return (
    <section className='sp-converter' aria-labelledby='converter-title'>
      <h2 id='converter-title'>{isTa ? UI_TA.converterTitle : 'Plot size converter'}</h2>
      <div className='i3d-converter-layout'>
        <div>
          <div className='sp-converter-inputs'>
            <label>{isTa ? UI_TA.converterSize : 'Size'}<input className='form-control' type='number' min='0' step='any' inputMode='decimal' value={value} onChange={(e) => setValue(e.target.value)} placeholder='e.g. 3' /></label>
            <label>{isTa ? UI_TA.converterUnit : 'Unit'}<select className='form-select' value={unit} onChange={(e) => setUnit(e.target.value)}>
              {UNITS.map(([id, name]) => <option key={id} value={id}>{isTa ? UI_TA.units[id] : name}</option>)}
            </select></label>
          </div>
          <dl aria-live='polite'>
            {UNITS.filter(([id]) => id !== unit).map(([id, name, size]) => (
              <div key={id}><dt>{isTa ? UI_TA.units[id] : name}</dt><dd>{sqft ? show(sqft / size) : '–'}</dd></div>
            ))}
          </dl>
        </div>

        <div className='i3d-plot-stage' aria-hidden='true'>
          <div className='i3d-plot-slab' style={{ '--ps': scale.toFixed(3) }}>
            <span className='i3d-plot-top'>
              <strong>{sqft ? `${show(sqft)} sq.ft` : (isTa ? UI_TA.converterEnter : 'Enter size')}</strong>
            </span>
            <span className='i3d-plot-front' />
            <span className='i3d-plot-left' />
          </div>
        </div>
      </div>
      <p className='small mb-0'>{isTa ? UI_TA.converterNote : 'For a quick idea only. Use the area in your land records and survey for any application.'}</p>
    </section>
  )
}

export default PlotConverter
