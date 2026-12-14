// Inlines a single-colour SVG from src/assets/icons or src/assets/logos.
// The SVGs draw with currentColor, so CSS `color` sets their colour.
const files = import.meta.glob(['../assets/icons/*.svg', '../assets/logos/*.svg'], {
  query: '?raw',
  import: 'default',
  eager: true,
})

const byName = {}
for (const path in files) {
  const [folder, file] = path.split('/').slice(-2)
  byName[`${folder}/${file.replace('.svg', '')}`] = files[path]
}

// name: "icons/mail" or "logos/bolt". With a label it's announced as an image;
// without one it's treated as decoration.
export default function Icon({ name, label, className = '' }) {
  const svg = byName[name]
  if (!svg) return null
  return (
    <span
      className={`icon ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
