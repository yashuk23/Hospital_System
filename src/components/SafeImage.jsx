import { useState } from 'react'
import { HeartPulse } from 'lucide-react'

function SafeImage({ src, alt, className = '', loading = 'lazy' }) {
  const [hasError, setHasError] = useState(false)

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-light text-primary/60 ${className}`}
      >
        <HeartPulse className="h-10 w-10" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  )
}

export default SafeImage
