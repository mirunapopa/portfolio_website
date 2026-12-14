// Colour scheme panel for trying out colours while running the site locally.
// Only loaded in development (see App.jsx); it never ships to the live site.
import { useEffect, useState } from 'react'
import './ColorPanel.css'

const COLORS = [
  { name: '--color-accent', label: 'Accent' },
  { name: '--color-accent-2', label: 'Second accent' },
  { name: '--color-dark', label: 'Dark' },
  { name: '--color-dark-2', label: 'Dark 2' },
  { name: '--color-light', label: 'Light background' },
  { name: '--color-text', label: 'Text' },
  { name: '--color-text-light', label: 'Light text' },
]

const STORAGE_KEY = 'dev_color_panel'

function readDefaults() {
  const styles = getComputedStyle(document.documentElement)
  const values = {}
  for (const { name } of COLORS) {
    values[name] = styles.getPropertyValue(name).trim().toLowerCase()
  }
  return values
}

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

function save(values) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(values))
  } catch {
    // Storage unavailable; changes just won't survive a reload.
  }
}

// Accepts "#abc", "abc", "#aabbcc" or "aabbcc"; returns "#aabbcc" or null.
function normaliseHex(input) {
  let hex = input.trim().replace(/^#/, '').toLowerCase()
  if (/^[0-9a-f]{3}$/.test(hex)) {
    hex = hex.split('').map((c) => c + c).join('')
  }
  return /^[0-9a-f]{6}$/.test(hex) ? `#${hex}` : null
}

export default function ColorPanel() {
  const [defaults] = useState(readDefaults)
  const [values, setValues] = useState(() => ({ ...defaults, ...loadSaved() }))
  const [drafts, setDrafts] = useState(values)
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    for (const { name } of COLORS) {
      if (values[name] === defaults[name]) {
        root.style.removeProperty(name)
      } else {
        root.style.setProperty(name, values[name])
      }
    }
    const changed = {}
    for (const { name } of COLORS) {
      if (values[name] !== defaults[name]) changed[name] = values[name]
    }
    save(changed)
  }, [values, defaults])

  function setColor(name, hex) {
    setValues((v) => ({ ...v, [name]: hex }))
    setDrafts((d) => ({ ...d, [name]: hex }))
  }

  function onHexInput(name, text) {
    setDrafts((d) => ({ ...d, [name]: text }))
    const hex = normaliseHex(text)
    if (hex) setValues((v) => ({ ...v, [name]: hex }))
  }

  function revert(name) {
    setColor(name, defaults[name])
  }

  function reset() {
    setValues(defaults)
    setDrafts(defaults)
  }

  async function copy() {
    const text = COLORS.map(({ name }) => `${name}: ${values[name]};`).join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      window.prompt('Copy these colours:', text)
    }
  }

  const isChanged = COLORS.some(({ name }) => values[name] !== defaults[name])

  if (!open) {
    return (
      <button
        type="button"
        className="color-panel-toggle"
        onClick={() => setOpen(true)}
        aria-label="Open colour panel"
      >
        Colours{isChanged ? ' •' : ''}
      </button>
    )
  }

  return (
    <div className="color-panel" role="dialog" aria-label="Colour panel">
      <div className="color-panel-header">
        <strong>Colours</strong>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close colour panel">
          ×
        </button>
      </div>

      {COLORS.map(({ name, label }) => {
        const draftValid = normaliseHex(drafts[name]) !== null
        const changed = values[name] !== defaults[name]
        return (
          <div key={name} className="color-panel-row">
            <input
              type="color"
              value={values[name]}
              onChange={(e) => setColor(name, e.target.value)}
              aria-label={`${label} colour picker`}
            />
            <span className="color-panel-label">{label}</span>
            <input
              type="text"
              className={draftValid ? '' : 'invalid'}
              value={drafts[name]}
              onChange={(e) => onHexInput(name, e.target.value)}
              onBlur={() => setDrafts((d) => ({ ...d, [name]: values[name] }))}
              spellCheck={false}
              maxLength={7}
              aria-label={`${label} hex value`}
            />
            <button
              type="button"
              className="color-panel-revert"
              onClick={() => revert(name)}
              disabled={!changed}
              title={changed ? `Revert ${label} to ${defaults[name]}` : undefined}
              aria-label={`Revert ${label}`}
            >
              ↺
            </button>
          </div>
        )
      })}

      <div className="color-panel-actions">
        <button type="button" onClick={reset} disabled={!isChanged}>
          Reset
        </button>
        <button type="button" onClick={copy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <p className="color-panel-note">Only visible on your computer.</p>
    </div>
  )
}
