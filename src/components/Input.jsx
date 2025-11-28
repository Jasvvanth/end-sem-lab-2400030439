import React from 'react'

export default function Input({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  size = 'md',
  width = '100%',
  style,
  className = ''
}) {
  const sizes = { sm: '28px', md: '36px', lg: '44px' }
  const base = {
    width,
    height: sizes[size],
    padding: '6px 10px',
    borderRadius: 8,
    border: '1px solid #d0d7de',
    outline: 'none',
    fontSize: 14,
    boxSizing: 'border-box'
  }

  return (
    <input
      className={className}
      value={value}
      onChange={onChange}
      type={type}
      placeholder={placeholder}
      style={{ ...base, ...style }}
    />
  )
}
