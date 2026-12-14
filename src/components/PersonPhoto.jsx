import { useState } from 'react'

// Initials used only as a fallback when a person photo is missing or fails to load.
export function initialsOf(name = '') {
  return name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
}

export default function PersonPhoto({ src, name, className = '', alt, fallback }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return fallback ?? null
  return (
    <img
      src={src}
      alt={alt ?? name}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
