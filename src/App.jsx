import { useState } from 'react';
import AudioRecorder from './components/AudioRecorder';
import Cart from './components/Cart';
import { processVoiceOrder, processTextOrder } from './api/orderApi';

function App() {
  const [cartResponse, setCartResponse] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderStatus, setOrderStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  const [textInput, setTextInput] = useState('');

  const handleAudioReady = async (audioBlob) => {
    executeOrder(() => processVoiceOrder(audioBlob));
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (!textInput.trim()) return;
    executeOrder(() => processTextOrder(textInput));
    setTextInput('');
  };

  const executeOrder = async (apiCall) => {
    setIsProcessing(true);
    setErrorMessage('');
    setOrderStatus('idle');
    
    try {
      const backendCartData = await apiCall();
      setCartResponse(backendCartData);
    } catch (error) {
      setErrorMessage(error.message || 'Failed to process command.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCheckout = () => {
    setOrderStatus('placed');
    setCartResponse(null); 
  };

  return (
    <div style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '2rem', 
      fontFamily: 'system-ui, sans-serif' 
    }}>
      <header style={{ marginBottom: '2rem', borderBottom: '2px solid #f0f0f0', paddingBottom: '1rem' }}>
        <h1 style={{ margin: 0, color: '#222' }}>Airgrab Agent</h1>
        <p style={{ color: '#666', margin: '0.5rem 0 0 0' }}>Agentic Food Delivery</p>
      </header>
      
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '3rem',
        alignItems: 'flex-start'
      }}>
        
        <div style={{ 
          flex: '1 1 400px', 
          backgroundColor: '#f8f9fa', 
          padding: '2rem', 
          borderRadius: '16px', 
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)' 
        }}>
          <h2 style={{ marginTop: 0, fontSize: '1.2rem', color: '#444' }}>What are you craving?</h2>
          
          <form onSubmit={handleTextSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '1.5rem' }}>
            <input 
              type="text" 
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="e.g., 2 chicken biryanis"
              disabled={isProcessing}
              style={{
                flex: 1,
                padding: '1rem',
                borderRadius: '8px',
                border: '1px solid #ddd',
                fontSize: '1rem',
                outline: 'none',
                boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.05)'
              }}
            />
            <button 
              type="submit" 
              disabled={isProcessing || !textInput.trim()}
              style={{
                padding: '0 1.5rem',
                backgroundColor: textInput.trim() ? '#000' : '#ccc',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: textInput.trim() ? 'pointer' : 'not-allowed',
                fontWeight: 'bold',
                transition: 'background-color 0.2s'
              }}
            >
              Send
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', margin: '2rem 0' }}>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#e0e0e0' }}></div>
            <span style={{ padding: '0 1rem', color: '#888', fontSize: '0.9rem', fontWeight: 'bold' }}>OR USE VOICE</span>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#e0e0e0' }}></div>
          </div>

          <AudioRecorder 
            onAudioReady={handleAudioReady} 
            isProcessing={isProcessing} 
          />
        </div>

        {/* RIGHT COLUMN: Cart & Status Area */}
        <div style={{ 
          flex: '1 1 400px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          
          {errorMessage && (
            <div style={{ color: '#721c24', backgroundColor: '#f8d7da', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #f5c6cb' }}>
              <strong>Error:</strong> {errorMessage}
            </div>
          )}

          {orderStatus === 'placed' && (
            <div style={{ color: '#155724', backgroundColor: '#d4edda', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #c3e6cb' }}>
              <h3 style={{ margin: '0 0 0.5rem 0' }}>✅ Order Placed Successfully!</h3>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>The restaurant has received your order and is preparing it now.</p>
            </div>
          )}

          {cartResponse ? (
            <Cart 
              cartData={cartResponse} 
              onCheckout={handleCheckout} 
            />
          ) : (
            <div style={{ 
              border: '2px dashed #e0e0e0', 
              borderRadius: '16px', 
              padding: '3rem 2rem', 
              textAlign: 'center',
              color: '#999',
              height:"280px"
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', marginTop:'2rem' }}>🛒</div>
              <h3 style={{ margin: '2rem 0 0.5rem 0', color: '#666' }}>Your cart is empty</h3>
              <p style={{ margin: 0, fontSize: '0.95rem' }}>Describe what you want to eat, and our agent will build your order here.</p>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}

export default App;