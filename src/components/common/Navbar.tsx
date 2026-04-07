import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();

  return (
    <nav style={{
      background: '#ffffff',
      boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
      padding: '1rem 2.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 99
    }}>

      <Link to="/" style={{
        fontSize: '1.25rem',
        fontWeight: 700,
        color: '#1d4ed8',
        textDecoration: 'none'
      }}>
        🏥 Parapharmacy Store
      </Link>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link to="/products" style={{ color: '#374151', textDecoration: 'none' }}>Products</Link>
        <Link to="/cart" style={{ color: '#374151', textDecoration: 'none' }}>
          🛒 Cart  <span style={{ color:'#2563eb', fontWeight:600 }}>({items.length})</span>
        </Link>

        {user ? (
          <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
            <span style={{ color:'#4b5563' }}>Hello {user.name}</span>

            {user.role === 'ADMIN' && (
              <Link to="/admin" style={{ color:'#7c3aed', textDecoration:'none', fontWeight:500 }}>
                Admin Panel
              </Link>
            )}

            <button 
              onClick={logout}
              style={{ 
                background:'#ef4444', 
                color:'white', 
                border:'none', 
                padding:'7px 14px', 
                borderRadius:'6px',
                cursor:'pointer'
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <Link 
            to="/login" 
            style={{ 
              background:'#2563eb', 
              color:'white', 
              padding:'9px 18px', 
              borderRadius:'6px', 
              textDecoration:'none' 
            }}
          >
            Login
          </Link>
        )}
      </div>

    </nav>
  )
}