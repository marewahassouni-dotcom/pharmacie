import React, { useEffect, useState } from 'react';
import { useCart } from '../../contexts/CartContext';
import Button from '../../components/common/Button';



export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    // Cleanup abort controller to prevent memory leaks
    const abortController = new AbortController();

    fetch('http://localhost:5000/api/products', { signal: abortController.signal })
      .then(res => {
        if (!res.ok) throw new Error("Could not load products from server");
        return res.json();
      })
      .then((data) => {
        // Convert decimal prices properly from backend
        const normalizedProducts = data.map(p => ({ ...p, price: Number(p.price) }));
        setProducts(normalizedProducts);
        setFetchError(null);
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setFetchError(err.message);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => abortController.abort();
  }, []);


  // --- Loading State
  if (loading) {
    return <div style={{ padding: '6rem 2rem', textAlign: 'center' }}>
      <div>⏳ Loading products...</div>
    </div>
  }

  // --- Error State
  if (fetchError) {
    return <div style={{ padding: '6rem 2rem', textAlign: 'center', color: '#dc2626' }}>
      <h3>❌ Failed to load products</h3>
      <p>{fetchError}</p>
      <p style={{ marginTop: '1rem', color: '#6b7280' }}>
        Make sure the backend server is running at http://localhost:5000
      </p>
      <Button style={{ marginTop: '1.5rem' }} onClick={() => window.location.reload()}>
        Retry Loading
      </Button>
    </div>
  }

  // --- Empty State
  if (products.length === 0) {
    return <div style={{ padding: '6rem 2rem', textAlign: 'center' }}>
      <h3>No products available at the moment</h3>
    </div>
  }


  // --- Normal Render
  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>All Products</h1>
      <p style={{ color: '#6b7280', marginBottom: '2rem' }}>{products.length} products available</p>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '1.5rem' 
      }}>
        {products.map(product => (
          <div 
            key={product.id} 
            style={{ 
              border: '1px solid #e5e7eb', 
              borderRadius: '12px', 
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}
          >
            {/* Product Placeholder Image */}
            <div style={{ 
              height: '160px', 
              background: '#f3f4f6', 
              borderRadius: '8px', 
              marginBottom: '0.5rem' 
            }} />
            
            <h4 style={{ margin: 0, fontSize: '1.05rem' }}>{product.name}</h4>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', margin: 0 }}>{product.category}</p>

            <div style={{ marginTop: 'auto' }}>
              <h3 style={{ color: '#16a34a', margin: '1rem 0', fontSize: '1.3rem' }}>
                $ {product.price.toFixed(2)}
              </h3>

              <Button 
                fullWidth 
                disabled={product.stock <= 0}
                onClick={() => {
                  addToCart(product);
                  alert(`✅ Added ${product.name} to cart`);
                }}
              >
                {product.stock <= 0 ? 'Out Of Stock' : 'Add To Cart'}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
