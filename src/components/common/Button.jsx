import Button from '../components/common/Button';

export default function TestButtons() {
  return (
    <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
      
      {/* Primary blue button */}
      <Button onClick={() => console.log('clicked')}>
        Add To Cart
      </Button>

      {/* Red danger button */}
      <Button variant="danger">
        Delete Item
      </Button>

      {/* Outline button */}
      <Button variant="outline">
        Cancel
      </Button>

      {/* Full width button */}
      <Button fullWidth>
        Proceed To Checkout
      </Button>

    </div>
  );
}