import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { UI_TA } from '../../locales/taMisc'
import { UI_EN } from '../../locales/uiEn'

// Square feet in one of each unit
const UNITS = [
  ['sqft', 1],
  ['sqm', 10.7639104],
  ['cent', 435.6],
  ['ground', 2400],
  ['acre', 43560],
]

const show = (n) => n.toLocaleString('en-IN', { maximumFractionDigits: 3 })

const PlotConverter = () => {
  const { i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const ui = isTa ? UI_TA : UI_EN
  const [value, setValue] = useState('3')
  const [unit, setUnit] = useState('cent')
  const number = Number(value)
  const sqft = value !== '' && number > 0 ? number * UNITS.find(([id]) => id === unit)[1] : 0
  const scale = sqft ? Math.min(1.15, Math.max(0.55, 0.45 + Math.log10(sqft + 10) * 0.14)) : 0.55

  return (
    <section className='sp-converter' aria-labelledby='converter-title'>
      <h2 id='converter-title'>{ui.converterTitle}</h2>
      <div className='i3d-converter-layout'>
        <div>
          <div className='sp-converter-inputs'>
            <label>{ui.converterSize}<input className='form-control' type='number' min='0' step='any' inputMode='decimal' value={value} onChange={(e) => setValue(e.target.value)} placeholder='e.g. 3' /></label>
            <label>{ui.converterUnit}<select className='form-select' value={unit} onChange={(e) => setUnit(e.target.value)}>
              {UNITS.map(([id]) => <option key={id} value={id}>{ui.units[id]}</option>)}
            </select></label>
          </div>
          <dl aria-live='polite'>
            {UNITS.filter(([id]) => id !== unit).map(([id, size]) => (
              <div key={id}><dt>{ui.units[id]}</dt><dd>{sqft ? show(sqft / size) : '–'}</dd></div>
            ))}
          </dl>
        </div>

        <div className='i3d-plot-stage' aria-hidden='true'>
          <div className='i3d-plot-slab' style={{ '--ps': scale.toFixed(3) }}>
            <span className='i3d-plot-top'>
              <strong>{sqft ? `${show(sqft)} sq.ft` : ui.converterEnter}</strong>
            </span>
            <span className='i3d-plot-front' />
            <span className='i3d-plot-left' />
          </div>
        </div>
      </div>
      <p className='small mb-0'>{ui.converterNote}</p>
    </section>
  )
}

export default PlotConverter
