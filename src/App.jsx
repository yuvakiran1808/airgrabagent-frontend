import { useState } from 'react';
import AudioRecorder from './components/AudioRecorder';
import Cart from './components/Cart';
import { processVoiceOrder } from './api/orderApi';

function App() {
  const [cartResponse, setCartResponse] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderStatus, setOrderStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleAudioReady = async (audioBlob) => {
    setIsProcessing(true);
    setErrorMessage('');
    setOrderStatus('idle');
    
    try {
      // Hit your Spring Boot Controller
      const backendCartData = await processVoiceOrder(audioBlob);
      setCartResponse(backendCartData);
    } catch (error) {
      setErrorMessage(error.message || 'Failed to process voice command.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCheckout = () => {
    setOrderStatus('placed');
    setCartResponse(null); // Clear cart after successful checkout
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Airgrab Voice Agent</h1>
      
      <AudioRecorder 
        onAudioReady={handleAudioReady} 
        isProcessing={isProcessing} 
      />

      {errorMessage && (
        <div style={{ color: '#721c24', backgroundColor: '#f8d7da', padding: '1rem', borderRadius: '4px', textAlign: 'center' }}>
          {errorMessage}
        </div>
      )}

      {orderStatus === 'placed' && (
        <div style={{ color: '#155724', backgroundColor: '#d4edda', padding: '1rem', borderRadius: '4px', textAlign: 'center', marginTop: '1rem' }}>
          <h3>Order Placed Successfully!</h3>
        </div>
      )}

      <Cart 
        cartData={cartResponse} 
        onCheckout={handleCheckout} 
      />
    </div>
  );
}

export default App;