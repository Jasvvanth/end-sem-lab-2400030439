import React from 'react'

export default function Card({
  title,
  children,
  bg = '#fff',
  style,
  className = '',
  shadow = true
}) {
  return (
    <div
      className={className}
      style={{
        background: bg,
        padding: 16,
        borderRadius: 12,
        boxShadow: shadow ? '0 6px 18px rgba(15,15,15,0.06)' : 'none',
        border: '1px solid rgba(0,0,0,0.04)',
        minWidth: 240,
        boxSizing: 'border-box',
        ...style
      }}
    >
      {title && <div style={{ marginBottom: 8, fontWeight: 700 }}>{title}</div>}
      <div>{children}</div>
    </div>
  )
}
