import { useState, useRef } from 'react';

export default function AudioRecorder({ onAudioReady, isProcessing }) {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const toggleRecording = async () => {
    // If we are currently recording, STOP the recording
    if (isRecording) {
      if (mediaRecorderRef.current) {
        mediaRecorderRef.current.stop();
        setIsRecording(false);
        // Turn off the microphone hardware light in the browser tab
        mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      }
      return;
    }

    // If we are NOT recording, START the recording
    try {
      // Request microphone access with built-in noise reduction
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: { 
          noiseSuppression: true, 
          echoCancellation: true 
        } 
      });
      
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      // Collect audio data as it streams in
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      // When stop() is called, bundle the audio and send it to App.jsx
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        onAudioReady(audioBlob);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Microphone access denied:", err);
      alert("Microphone access is required to place an order.");
    }
  };

  return (
    <div style={{ textAlign: 'center', margin: '2rem 0' }}>
      
      {/* Pulsing visual indicator when recording */}
      <div style={{ height: '30px', marginBottom: '10px' }}>
        {isRecording && (
          <span style={{ 
            display: 'inline-block', 
            color: '#ff4444', 
            fontWeight: 'bold',
            animation: 'pulse 1.5s infinite' 
          }}>
            🔴 Recording...
          </span>
        )}
      </div>

      <button 
        onClick={toggleRecording}
        disabled={isProcessing}
        style={{
          padding: '1.5rem 3rem',
          fontSize: '1.2rem',
          backgroundColor: isProcessing ? '#ccc' : (isRecording ? '#ff4444' : '#4CAF50'),
          color: 'white',
          border: 'none',
          borderRadius: '50px',
          cursor: isProcessing ? 'not-allowed' : 'pointer',
          transition: 'background-color 0.3s ease',
          boxShadow: isRecording ? '0 0 15px rgba(255, 68, 68, 0.5)' : 'none',
          fontWeight: 'bold'
        }}
      >
        {isProcessing 
          ? "Processing..." 
          : (isRecording ? "⏹️ Tap to Stop" : "🎤 Tap to Start")}
      </button>

      {/* Adding a quick CSS keyframe for the pulsing text effect */}
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.3; }
            100% { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}