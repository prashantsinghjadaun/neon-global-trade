import { useState, type ComponentProps } from 'react'
import { ImageOff } from 'lucide-react'

export function Photo({
  image,
  alt,
  ...props
}: Omit<ComponentProps<'img'>, 'src' | 'alt'> & { image: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  if (failed)
    return (
      <span
        className={`photo-fallback ${props.className ?? ''}`}
        role="img"
        aria-label={alt}
        aria-hidden={props['aria-hidden']}
      >
        <ImageOff />
      </span>
    )
  return (
    <img
      loading="lazy"
      decoding="async"
      {...props}
      src={`./images/${image}.webp`}
      alt={alt}
      onError={props.onError ?? (() => setFailed(true))}
    />
  )
}

export function Heading({ label, title }: { label: string; title: string }) {
  return (
    <div className="heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
    </div>
  )
}

export function Wordmark() {
  return (
    <a href="#home" className="wordmark" aria-label="Neon home">
      <img src="./mark.svg" width="46" height="40" alt="" />
      NEON
    </a>
  )
}
