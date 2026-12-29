import React, { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { UI_TA } from '../../locales/taMisc'
import { UI_EN } from '../../locales/uiEn'
import '../../css/build3d.css'

const DEFAULT_ROT = { x: 58, z: -36 }

// Reusable watertight 3D box anchored at (x, y, z) where +Z points up from the plot.
const Box = ({ x, y, z = 0, w, d, h, className = '', style = {}, children }) => (
  <div
    className={`j3b-box ${className}`}
    style={{
      '--x': `${x}px`,
      '--y': `${y}px`,
      '--z': `${z}px`,
      '--w': `${w}px`,
      '--d': `${d}px`,
      '--h': `${h}px`,
      ...style,
    }}
  >
    <i className='j3b-face j3b-top' />
    <i className='j3b-face j3b-front' />
    <i className='j3b-face j3b-left' />
    <i className='j3b-face j3b-back' />
    <i className='j3b-face j3b-right' />
    {children}
  </div>
)

// Controlled 8-step 3D villa animation with pointer-drag 360° rotation.
const Build3D = ({ step, steps, playing, onSelect, onTogglePlay }) => {
  const { t, i18n } = useTranslation()
  const isTa = i18n.language === 'ta'
  const ui = isTa ? UI_TA : UI_EN
  const current = steps[step] || steps[0]
  const dragRef = useRef(null)
  const [rot, setRot] = useState(DEFAULT_ROT)
  const [customRot, setCustomRot] = useState(false)
  const [dragging, setDragging] = useState(false)

  const onPointerDown = (e) => {
    dragRef.current = { startX: e.clientX, startY: e.clientY, rotX: rot.x, rotZ: rot.z }
    setDragging(true)
    setCustomRot(true)
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  const onPointerMove = (e) => {
    if (!dragRef.current) return
    const dx = e.clientX - dragRef.current.startX
    const dy = e.clientY - dragRef.current.startY
    const nextZ = dragRef.current.rotZ - dx * 0.55
    const nextX = Math.max(25, Math.min(82, dragRef.current.rotX - dy * 0.35))
    setRot({ x: nextX, z: nextZ })
  }

  const endDrag = () => {
    dragRef.current = null
    setDragging(false)
  }

  const resetView = () => {
    setRot(DEFAULT_ROT)
    setCustomRot(false)
  }

  const sceneStyle = customRot
    ? { transform: `translateY(26px) rotateX(${rot.x.toFixed(1)}deg) rotateZ(${rot.z.toFixed(1)}deg)` }
    : undefined

  return (
    <div className='j3b-wrap' data-fx='' role='region' aria-label='Interactive 3D animation showing a building progressing through all 8 project stages'>
      <div className='j3b-hud'>
        <span className='j3b-hud-step'>{t('home.stepLabel')} {step + 1} {t('home.stepOf')} {steps.length}</span>
        <strong className='j3b-hud-title'>{current[1]}</strong>
      </div>

      <div
        className={`j3b-viewport ${dragging ? 'is-dragging' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        title='Drag to rotate 3D model'
      >
        <div
          className={`j3b-scene step-${step} ${playing && !customRot ? 'is-playing' : ''}`}
          style={sceneStyle}
        >
          {/* Rotating holographic drafting turntable ring beneath the plinth */}
          <div className='j3b-turntable' aria-hidden='true'>
            <span className='j3b-ring j3b-ring-outer' />
            <span className='j3b-ring j3b-ring-inner' />
          </div>

          {/* Step 1: Base plot plinth */}
          <Box x={0} y={0} z={-14} w={250} d={190} h={14} className='j3b-plinth' />

          {/* Step 1: Consultation center beacon on the empty plot */}
          <div className='j3b-layer j3b-beacon' aria-hidden='true'>
            <span className='j3b-beacon-ring' />
            <span className='j3b-beacon-dot' />
          </div>

          {/* Step 2: Site visit — survey pegs & laser measurement crosshairs */}
          <div className='j3b-layer j3b-survey' aria-hidden='true'>
            {[[18, 18], [226, 18], [18, 166], [226, 166]].map(([px, py], i) => (
              <Box key={i} x={px} y={py} z={0} w={6} d={6} h={22} className='j3b-peg' />
            ))}
            <span className='j3b-scan-line j3b-scan-x' />
            <span className='j3b-scan-line j3b-scan-y' />
          </div>

          {/* Step 3: Documentation verified — illuminated plot boundary lock */}
          <div className='j3b-layer j3b-boundary' aria-hidden='true'>
            <span className='j3b-boundary-frame' />
          </div>

          {/* Step 4: Planning & approvals — 2D Vastu floor plan footprint */}
          <div className='j3b-layer j3b-plan' aria-hidden='true'>
            <span className='j3b-plan-outline' />
            <span className='j3b-plan-wall' style={{ left: '84px', top: '0', width: '2px', height: '116px' }} />
            <span className='j3b-plan-wall' style={{ left: '0', top: '56px', width: '166px', height: '2px' }} />
            <span className='j3b-plan-wall' style={{ left: '126px', top: '56px', width: '2px', height: '60px' }} />
          </div>

          {/* Courtyard lawn (Step 8) */}
          <div className='j3b-lawn' aria-hidden='true' />

          {/* Step 6: Structural foundation pad + 6 RCC columns */}
          <div className='j3b-layer j3b-foundation'>
            <Box x={36} y={28} z={0} w={178} d={128} h={8} className='j3b-pad' />
          </div>
          <div className='j3b-layer j3b-columns'>
            {[[42, 34], [198, 34], [42, 140], [198, 140], [122, 34], [122, 140]].map(([cx, cy], i) => (
              <Box key={i} x={cx} y={cy} z={0} w={10} d={10} h={54} className='j3b-col' style={{ transitionDelay: `${i * 45}ms` }} />
            ))}
          </div>

          {/* Step 5: Interior & exterior concept massing */}
          <div className='j3b-layer j3b-ground'>
            <Box x={42} y={34} z={8} w={166} d={116} h={46} className='j3b-wall-gf' />
            <span className='j3b-opening j3b-win-front j3b-door' style={{ left: '62px', top: '150.8px', width: '22px', height: '32px', '--oz': '8px' }} />
            <span className='j3b-opening j3b-win-front' style={{ left: '104px', top: '150.8px', width: '42px', height: '24px', '--oz': '22px' }} />
            <span className='j3b-opening j3b-win-front' style={{ left: '162px', top: '150.8px', width: '28px', height: '24px', '--oz': '22px' }} />
            <span className='j3b-opening j3b-win-left' style={{ left: '41.2px', top: '62px', width: '24px', height: '56px', '--oz': '22px' }} />
          </div>

          {/* Step 6: Cantilevered structural mid-floor slab */}
          <div className='j3b-layer j3b-midslab'>
            <Box x={34} y={26} z={54} w={182} d={134} h={8} className='j3b-slab' />
          </div>

          {/* Step 5->7: First floor design + amber wood louver + glass balcony rail */}
          <div className='j3b-layer j3b-first'>
            <Box x={56} y={36} z={62} w={140} d={90} h={44} className='j3b-wall-ff' />
            <Box x={156} y={120} z={62} w={36} d={10} h={44} className='j3b-amber-fin' />
            <span className='j3b-glass-rail' />
            <span className='j3b-opening j3b-win-front' style={{ left: '72px', top: '126.8px', width: '58px', height: '26px', '--oz': '70px' }} />
            <span className='j3b-opening j3b-win-left' style={{ left: '55.2px', top: '56px', width: '24px', height: '48px', '--oz': '72px' }} />
          </div>

          {/* Step 7: Engineering & estimation — roof slab, parapet & dimension bars */}
          <div className='j3b-layer j3b-roof'>
            <Box x={44} y={26} z={106} w={164} d={116} h={8} className='j3b-slab j3b-roof-slab' />
            <Box x={44} y={26} z={114} w={164} d={6} h={10} className='j3b-parapet' />
            <Box x={44} y={26} z={114} w={6} d={116} h={10} className='j3b-parapet' />
            <span className='j3b-led-strip' />
          </div>

          <div className='j3b-layer j3b-dims' aria-hidden='true'>
            <span className='j3b-dim-front' />
            <span className='j3b-dim-left' />
          </div>

          {/* Animated 3D amber tower crane active during construction steps */}
          <div className='j3b-layer j3b-crane' aria-hidden='true'>
            <Box x={218} y={14} z={0} w={10} d={10} h={138} className='j3b-crane-mast' />
            <div className='j3b-crane-boom-pivot'>
              <Box x={-120} y={0} z={138} w={162} d={8} h={7} className='j3b-crane-boom' />
              <span className='j3b-crane-cable' />
              <span className='j3b-crane-hook' />
            </div>
          </div>

          {/* Step 8: Execution & handover — landscaping tree */}
          <div className='j3b-layer j3b-tree' aria-hidden='true'>
            <Box x={16} y={142} z={0} w={6} d={6} h={18} className='j3b-trunk' />
            <Box x={8} y={134} z={18} w={22} d={22} h={22} className='j3b-foliage' />
          </div>
        </div>

        <span className='j3b-drag-hint' aria-hidden='true'>
          <i className='bi bi-arrows-move'></i> {ui.dragHint}
        </span>

        {/* Subtle glowing drafting particles floating upward */}
        <div className='j3b-sparks' aria-hidden='true'>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} style={{ left: `${18 + i * 13}%`, animationDelay: `${i * 0.6}s` }} />
          ))}
        </div>
      </div>

      {/* Compact 1-8 stepper bar + Play/Pause + Reset View */}
      <div className='j3b-stepper'>
        <div className='j3b-dots' role='group' aria-label='Select build step'>
          {steps.map(([, title], i) => (
            <button
              key={title}
              type='button'
              className={`j3b-dot ${step === i ? 'is-active' : step > i ? 'is-done' : ''}`}
              onClick={() => onSelect(i)}
              aria-label={`Step ${i + 1}: ${title}`}
              aria-pressed={step === i}
              title={`Step ${i + 1}: ${title}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <button
          type='button'
          className='j3b-play'
          onClick={onTogglePlay}
          aria-label={playing ? 'Pause 3D build animation' : 'Play 3D build animation'}
          title={playing ? 'Pause' : 'Play'}
        >
          <i className={`bi ${playing ? 'bi-pause-fill' : 'bi-play-fill'}`}></i>
        </button>
        {customRot && (
          <button
            type='button'
            className='j3b-reset'
            onClick={resetView}
            title='Reset 3D camera angle'
            aria-label='Reset 3D camera angle'
          >
            <i className='bi bi-arrow-counterclockwise'></i> {ui.resetView}
          </button>
        )}
      </div>
    </div>
  )
}

export default Build3D
