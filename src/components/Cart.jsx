export default function Cart({ cartData, onCheckout }) {
  // 1. Guard check: Make sure cartData exists and contains the items array
  if (!cartData || !cartData.items || !Array.isArray(cartData.items) || cartData.items.length === 0) {
    return null;
  }

  // 2. Safely calculate the grand total using the items array inside the wrapper object
  const cartTotal = cartData.items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  return (
    <div style={{ border: '1px solid #e0e0e0', padding: '1.5rem', borderRadius: '8px', marginTop: '2rem' }}>
      <h2>Your Order</h2>
      
      {/* 3. Display the AI generated order summary if it exists */}
      {cartData.orderSummary && (
        <p style={{ color: '#007bff', backgroundColor: '#e8f4ff', padding: '0.75rem', borderRadius: '6px', fontSize: '0.9rem', lineHeight: '1.4' }}>
          🤖 <strong>Agent Summary:</strong> {cartData.orderSummary}
        </p>
      )}
      
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {/* 4. Loop through the items array inside cartData */}
        {cartData.items.map((item, index) => (
          <li key={index} style={{ padding: '1rem 0', borderBottom: '1px solid #f0f0f0' }}>
            
            {/* Restaurant Name */}
            <div style={{ color: '#666', marginBottom: '0.4rem', fontSize: '0.85rem' }}>
              Preparing at: <strong>{item.restaurantName}</strong>
            </div>
            
            {/* Dish & Price */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
              <span>
                <strong>{item.quantity}x</strong> {item.dishName}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>

            {/* AI Reasoning */}
            <div style={{ padding: '0.5rem', backgroundColor: '#f8f9fa', borderLeft: '3px solid #007bff', borderRadius: '4px', fontSize: '0.85rem', fontStyle: 'italic', color: '#555' }}>
              ✨ {item.reasonForMatch}
            </div>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 'bold', margin: '1.5rem 0' }}>
        <span>Total:</span>
        <span>₹{cartTotal}</span>
      </div>

      <button 
        onClick={onCheckout}
        style={{
          width: '100%',
          padding: '1rem',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1.1rem',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        Finalize & Pay dummy ₹{cartTotal}
      </button>
    </div>
  );
}