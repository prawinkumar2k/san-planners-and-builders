import React, { useState } from 'react'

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
  const [value, setValue] = useState('')
  const [unit, setUnit] = useState('cent')
  const number = Number(value)
  const sqft = value !== '' && number > 0 ? number * UNITS.find(([id]) => id === unit)[2] : 0

  return (
    <section className='sp-converter' aria-labelledby='converter-title'>
      <h2 id='converter-title'>Plot size converter</h2>
      <div className='sp-converter-inputs'>
        <label>Size<input className='form-control' type='number' min='0' step='any' inputMode='decimal' value={value} onChange={(e) => setValue(e.target.value)} placeholder='e.g. 3' /></label>
        <label>Unit<select className='form-select' value={unit} onChange={(e) => setUnit(e.target.value)}>
          {UNITS.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select></label>
      </div>
      <dl aria-live='polite'>
        {UNITS.filter(([id]) => id !== unit).map(([id, name, size]) => (
          <div key={id}><dt>{name}</dt><dd>{sqft ? show(sqft / size) : '–'}</dd></div>
        ))}
      </dl>
      <p className='small mb-0'>For a quick idea only. Use the area in your land records and survey for any application.</p>
    </section>
  )
}

export default PlotConverter
