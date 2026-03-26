const getInitials = (company) =>
  company
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

const LogoCanvas = ({ children, label, viewBox = '0 0 48 48' }) => (
  <span className="brand-logo" role="img" aria-label={label}>
    <svg viewBox={viewBox} aria-hidden="true" focusable="false">
      {children}
    </svg>
  </span>
)

const BrandLogo = ({ company }) => {
  const brand = company.toLowerCase()
  const label = `${company} logo`

  switch (brand) {
    case 'google':
      return (
        <LogoCanvas label={label}>
          <rect width="48" height="48" rx="14" fill="#ffffff" />
          <circle cx="24" cy="24" r="18" fill="#ffffff" stroke="#e5e7eb" />
          <path
            d="M24 12a12 12 0 1 0 11.52 15.3H24v-4.8h17.1c.2 1 .3 1.9.3 2.9C41.4 35.1 34.1 42 24 42S6 33.9 6 24S13.9 6 24 6c4.6 0 8.8 1.7 12 4.6l-3.4 3.4C30.2 13 27.3 12 24 12Z"
            fill="#4285F4"
          />
          <path d="M12.2 17.2A18 18 0 0 1 24 12v-6A24 24 0 0 0 8 12l4.2 5.2Z" fill="#EA4335" />
          <path
            d="M24 42c6.1 0 11.3-2.3 14.8-6.2l-4.6-3.6A12.3 12.3 0 0 1 24 36a12 12 0 0 1-11.5-8.3l-4.8 3.7A18 18 0 0 0 24 42Z"
            fill="#34A853"
          />
          <path d="M7.7 16.3A17.9 17.9 0 0 0 6 24c0 2.7.6 5.3 1.7 7.7l4.8-3.7A12 12 0 0 1 12 24c0-1.4.2-2.7.7-4l-5-3.7Z" fill="#FBBC05" />
        </LogoCanvas>
      )
    case 'amazon':
      return (
        <LogoCanvas label={label}>
          <rect width="48" height="48" rx="14" fill="#111827" />
          <text
            x="19"
            y="28"
            fill="#ffffff"
            fontSize="20"
            fontWeight="700"
            fontFamily="Arial, sans-serif"
          >
            a
          </text>
          <path
            d="M13 31c5.2 4.2 13.2 5 22 1.1"
            fill="none"
            stroke="#FF9900"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M31.8 29.8l4.4 1.8l-3.7 2.7" fill="#FF9900" />
        </LogoCanvas>
      )
    case 'microsoft':
      return (
        <LogoCanvas label={label}>
          <rect width="48" height="48" rx="14" fill="#ffffff" />
          <rect x="10" y="10" width="12" height="12" rx="2" fill="#F25022" />
          <rect x="26" y="10" width="12" height="12" rx="2" fill="#7FBA00" />
          <rect x="10" y="26" width="12" height="12" rx="2" fill="#00A4EF" />
          <rect x="26" y="26" width="12" height="12" rx="2" fill="#FFB900" />
        </LogoCanvas>
      )
    case 'netflix':
      return (
        <LogoCanvas label={label}>
          <rect width="48" height="48" rx="14" fill="#111111" />
          <path d="M15 10h5l13 28h-5L15 10Z" fill="#B20710" />
          <path d="M15 10h5v28h-5Z" fill="#E50914" />
          <path d="M28 10h5v28h-5Z" fill="#E50914" />
        </LogoCanvas>
      )
    case 'meta':
      return (
        <LogoCanvas label={label}>
          <rect width="48" height="48" rx="14" fill="#ffffff" />
          <path
            d="M8 28c3.4-10.3 8-15.4 13.7-15.4c5.2 0 8.2 4.6 10.8 10c2.1 4.2 3.6 6.3 5.5 6.3c1.8 0 3.1-1.5 3.9-4.8"
            fill="none"
            stroke="#0866FF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M40 28c-3.4-10.3-8-15.4-13.7-15.4c-5.2 0-8.2 4.6-10.8 10c-2.1 4.2-3.6 6.3-5.5 6.3c-1.8 0-3.1-1.5-3.9-4.8"
            fill="none"
            stroke="#0866FF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </LogoCanvas>
      )
    case 'tesla':
      return (
        <LogoCanvas label={label}>
          <rect width="48" height="48" rx="14" fill="#ffffff" />
          <path d="M12 14c5.4-2.9 18.6-2.9 24 0c-2.7 1-5.9 1.7-10 2.1v18.9h-4V16.1c-4.1-.4-7.3-1.1-10-2.1Z" fill="#E82127" />
          <path d="M18 18.8c2 .5 4 .8 6 .8s4-.3 6-.8v3.1c-1.9.4-3.9.6-6 .6s-4.1-.2-6-.6v-3.1Z" fill="#E82127" />
        </LogoCanvas>
      )
    case 'spotify':
      return (
        <LogoCanvas label={label}>
          <rect width="48" height="48" rx="24" fill="#1ED760" />
          <path
            d="M15 19.5c6.6-2 13.4-1.4 18.4.8"
            fill="none"
            stroke="#111111"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M16.8 24.2c5.2-1.5 10.4-1.1 14.5.8"
            fill="none"
            stroke="#111111"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M18.5 28.7c4-.9 7.7-.6 10.7.7"
            fill="none"
            stroke="#111111"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </LogoCanvas>
      )
    case 'adobe':
      return (
        <LogoCanvas label={label}>
          <rect width="48" height="48" rx="14" fill="#FA0F00" />
          <path d="M12 36L21 12h6l9 24h-5.2l-2.1-5.7H19.4L17.3 36H12Z" fill="#ffffff" />
          <path d="M24 19.5l3.1 8.1h-6.2l3.1-8.1Z" fill="#FA0F00" />
        </LogoCanvas>
      )
    case 'uber':
      return (
        <LogoCanvas label={label}>
          <rect width="48" height="48" rx="14" fill="#111111" />
          <path
            d="M15 14v10.6c0 5.5 3.6 8.4 9 8.4s9-2.9 9-8.4V14h-4.8v10.1c0 2.8-1.4 4.4-4.2 4.4s-4.2-1.6-4.2-4.4V14H15Z"
            fill="#ffffff"
          />
        </LogoCanvas>
      )
    case 'airbnb':
      return (
        <LogoCanvas label={label}>
          <rect width="48" height="48" rx="14" fill="#FF5A5F" />
          <path
            d="M24 13c1.8 0 3.4 1.1 4.1 2.7l7.2 16.1c.5 1.1.2 2.4-.7 3.2a4.2 4.2 0 0 1-6 0l-1.9-2l-1.2-1.3a2 2 0 0 0-2.9 0l-1.2 1.3l-1.9 2a4.2 4.2 0 0 1-6 0a3 3 0 0 1-.7-3.2l7.2-16.1A4.5 4.5 0 0 1 24 13Zm0 6.4l-3.8 8.6a1.3 1.3 0 0 0 .3 1.5a1.8 1.8 0 0 0 2.6 0l.9-1l.9-1a2.4 2.4 0 0 1 3.4 0l.9 1l.9 1a1.8 1.8 0 0 0 2.6 0a1.3 1.3 0 0 0 .3-1.5L24 19.4Z"
            fill="#ffffff"
          />
        </LogoCanvas>
      )
    default:
      return (
        <LogoCanvas label={label}>
          <rect width="48" height="48" rx="14" fill="#111827" />
          <text
            x="24"
            y="30"
            fill="#ffffff"
            fontSize="16"
            fontWeight="700"
            textAnchor="middle"
            fontFamily="Arial, sans-serif"
          >
            {getInitials(company)}
          </text>
        </LogoCanvas>
      )
  }
}

export default BrandLogo
