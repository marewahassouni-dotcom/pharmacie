import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import Navbar from '../../components/common/Navbar'
import ProductCard from '../../components/client/ProductCard'
export default function Home(){
  const { items } = useCart();

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h1>🏥 Parapharmacy Store</h1>
        <Link to="/cart" style={{ padding: '10px 20px', background: '#2563eb', color: 'white', borderRadius: '6px', textDecoration: 'none' }}>
          🛒 Cart ({ items.length })
        </Link>
      </header>

      <div style={{ textAlign: 'center', padding: '4rem 0', background: '#f0f9ff', borderRadius: '12px', marginBottom: '3rem' }}>
        <h2>Welcome to our Parapharmacy</h2>
        <p>Skincare, hygiene, medical supplies & baby care products</p>
        <Link to="/products" style={{ display: 'inline-block', marginTop: '1rem', padding: '12px 24px', background: '#16a34a', color: 'white', borderRadius: '6px', textDecoration: 'none' }}>
          Browse All Products
        </Link>
      </div>

      <h3>Categories</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
        { ['Skincare', 'Hygiene', 'Medical Equipment', 'Baby Care'].map(cat => (
          <div key={cat} style={{ padding: '2rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px #00000012', textAlign: 'center' }}>
            { cat }
          </div>
        )) }
      </div>
    </div>
  )
}