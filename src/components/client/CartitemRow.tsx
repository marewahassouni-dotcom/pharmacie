import { useCart } from '../../contexts/CartContext'

interface CartItemRowProps {
  id: number
  name: string
  price: number
  quantity: number
}

export default function CartItemRow({ id, name, price, quantity }: CartItemRowProps) {
  const { removeFromCart } = useCart()

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem',
      borderBottom: '1px solid #e5e7eb'
    }}>
      <div>
        <h4 style={{ margin: 0 }}>{name}</h4>
        <p style={{ color: '#6b7280', margin: '0.3rem 0 0 0' }}>
          Qty: {quantity} | Subtotal: $ {(price * quantity).toFixed(2)}
        </p>
      </div>

      <button
        onClick={() => removeFromCart(id)}
        style={{ background: '#dc2626', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px' }}
      >
        Remove
      </button>
    </div>
  )
}