import { useCart } from '../../contexts/CartContext';

export default function Cart() {
  const { items, removeFromCart, clearCart, total } = useCart();

  if(items.length === 0) {
    return <div style={{ padding: '5rem', textAlign: 'center' }}>
      <h3>🛒 Your cart is empty</h3>
    </div>
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <h1>Your Shopping Cart</h1>

      <div style={{ marginTop: '2rem' }}>
        { items.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderBottom: '1px solid #e5e7eb' }}>
            <div>
              <h4>{ item.name }</h4>
              <p>Qty: { item.quantity } | $ { (item.price * item.quantity).toFixed(2) }</p>
            </div>
            <button onClick={() => removeFromCart(item.id)} style={{ background: '#dc2626', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px' }}>
              Remove
            </button>
          </div>
        )) }

        <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '8px' }}>
          <h3>Total: $ { total.toFixed(2) }</h3>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
            <button onClick={clearCart} style={{ padding: '10px 20px', border: '1px solid #dc2626', color: '#dc2626', borderRadius: '6px', background: 'white' }}>
              Clear Cart
            </button>
            <button style={{ padding: '10px 24px', background: '#16a34a', color: 'white', border: 'none', borderRadius: '6px' }}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}