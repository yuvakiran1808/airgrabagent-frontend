const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const processVoiceOrder = async (audioBlob) => {
  const formData = new FormData();
  // The key 'file' matches your backend @RequestParam("file")
  formData.append('file', audioBlob, 'voice-order.webm');

  try {
    const response = await fetch(`${API_BASE_URL}/api/process-voice`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to process audio');
    }

    return await response.json();
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};