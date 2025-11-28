import React from 'react'

export default function Button({
  children,
  variant = 'solid',
  bg,
  color = '#fff',
  size = 'md',
  onClick,
  style,
  className = ''
}) {
  const sizes = {
    sm: { padding: '6px 10px', fontSize: '13px' },
    md: { padding: '10px 14px', fontSize: '15px' },
    lg: { padding: '14px 20px', fontSize: '17px' },
  }

  const base = {
    borderRadius: 8,
    border: '1px solid transparent',
    cursor: 'pointer',
    fontWeight: 600,
    transition: 'transform .08s ease, box-shadow .08s ease'
  }

  const variantStyle = variant === 'outline'
    ? { background: 'transparent', border: `1px solid ${bg || '#1a73e8'}`, color: bg || '#1a73e8' }
    : { background: bg || '#1a73e8', color }

  return (
    <button
      onClick={onClick}
      className={className}
      style={{ ...base, ...sizes[size], ...variantStyle, ...style }}
      onMouseDown={(e)=> e.currentTarget.style.transform='translateY(1px)'}
      onMouseUp={(e)=> e.currentTarget.style.transform='translateY(0px)'}
    >
      {children}
    </button>
  )
}
