import { Link } from 'react-router-dom'

/* ————— Responsives Bild aus dem optimierten Bestand ————— */
export function Img({ name, alt = '', className = '', sizes = '100vw', eager = false, ...rest }) {
  return (
    <img
      src={`/images/w1600/${name}.webp`}
      srcSet={`/images/w400/${name}.webp 400w, /images/w800/${name}.webp 800w, /images/w1600/${name}.webp 1600w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      fetchpriority={eager ? 'high' : undefined}
      className={className}
      {...rest}
    />
  )
}

/* ————— Buttons ————— */
const base =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-200 active:scale-[0.98]'

export function ButtonGold({ to, href, children, className = '', ...rest }) {
  const cls = `${base} bg-gold-400 text-cacao-950 hover:bg-gold-300 hover:shadow-lg hover:shadow-gold-400/25 ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>
  return <button className={cls} {...rest}>{children}</button>
}

export function ButtonGhost({ to, href, children, dark = false, className = '', ...rest }) {
  const tone = dark
    ? 'border-cream-100/40 text-cream-100 hover:border-cream-100 hover:bg-cream-100/10'
    : 'border-cacao-900/30 text-cacao-900 hover:border-cacao-900 hover:bg-cacao-900/5'
  const cls = `${base} border ${tone} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>
  return <button className={cls} {...rest}>{children}</button>
}

/* ————— Icon-Set (ein Stil: 1.75er Stroke, rund) ————— */
export function Icon({ name, className = 'h-7 w-7' }) {
  const paths = {
    glas: (
      <>
        <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    kakao: (
      <>
        <path d="M12 3c3.5 2.2 5.5 5.4 5.5 9s-2 6.8-5.5 9c-3.5-2.2-5.5-5.4-5.5-9s2-6.8 5.5-9Z" />
        <path d="M12 7v10M9 9.5c1.8 1.2 4.2 1.2 6 0M9 14.5c1.8-1.2 4.2-1.2 6 0" />
      </>
    ),
    hand: (
      <>
        <path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10m0-5.5v-1a1.5 1.5 0 0 1 3 0V10m0-4.5a1.5 1.5 0 0 1 3 0V12" />
        <path d="M16 8.5a1.5 1.5 0 0 1 3 0v5c0 4.4-2.6 7.5-7 7.5-3.8 0-5.4-2-7.6-5.9-.5-.9-.2-2 .7-2.5.8-.4 1.7-.2 2.3.5L9 14.5" />
      </>
    ),
    blatt: (
      <>
        <path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16Z" />
        <path d="M4 20c4-6 8-10 12-12" />
      </>
    ),
    uhr: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z" />
        <circle cx="12" cy="10.5" r="2.2" />
      </>
    ),
    tel: (
      <path d="M5 4h3.5l1.8 4.5-2.2 1.6a12.5 12.5 0 0 0 5.8 5.8l1.6-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.7 20 4 13.3 3.5 5.6A1.5 1.5 0 0 1 5 4Z" />
    ),
    mail: (
      <>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m4.5 7.5 7.5 5.5 7.5-5.5" />
      </>
    ),
    pfeil: <path d="M4 12h15m0 0-6-6m6 6-6 6" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    stern: (
      <path d="m12 3.5 2.5 5.4 5.9.7-4.4 4 1.2 5.9L12 16.6l-5.2 2.9 1.2-5.9-4.4-4 5.9-.7L12 3.5Z" />
    ),
    herz: (
      <path d="M12 20s-7.5-4.7-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.3-7.5 10-7.5 10Z" />
    ),
    check: <path d="m5 13 4 4L19 7" />,
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

/* ————— Sektions-Kopf ————— */
export function SectionHead({ eyebrow, children, dark = false, center = false, className = '' }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow mb-4 ${dark ? 'text-gold-300' : 'text-gold-600'}`}>{eyebrow}</p>
      )}
      <h2 className={`text-3xl sm:text-4xl lg:text-5xl ${dark ? 'text-cream-100' : 'text-cacao-900'}`}>
        {children}
      </h2>
    </div>
  )
}
