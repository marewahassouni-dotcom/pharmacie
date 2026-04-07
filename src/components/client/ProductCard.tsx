import React from 'react';

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'danger' | 'outline'
  onClick?: () => void
  disabled?: boolean
  fullWidth?: boolean
}

export default function Button({ 
  children, 
  variant = 'primary', 
  onClick, 
  disabled, 
  fullWidth 
}: ButtonProps) {

  // ✅ Base + variant styles correctly merged now
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        // Base button styles
        padding: '10px 18px',
        borderRadius: '6px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        width: fullWidth ? '100%' : 'auto',
        fontWeight: 500,
        transition: 'all 0.2s ease',

        // ✅ Variant styles are NOW APPLIED correctly here
        ...(variant === 'primary' && {
          background: '#2563eb', 
          color: 'white', 
          border: 'none'
        }),
        ...(variant === 'danger' && {
          background: '#dc2626', 
          color: 'white', 
          border: 'none'
        }),
        ...(variant === 'outline' && {
          background: 'white', 
          color: '#2563eb', 
          border: '1px solid #2563eb'
        }),

        // Hover effect
      
      }}
    >
      {children}
    </button>
  )
}