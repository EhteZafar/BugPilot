import axios from "axios";

const API_BASE_URL = "http://localhost:8000"; // Replace with your FastAPI URL

export const sendMessageToAPI = async (query: string) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/chat`, {
      query: query, // Sending message as JSON body
    });
    return response.data.response; // Backend returns { query: "...", response: "..." }
  } catch (error) {
    console.error("API Error:", error);
    return "Error fetching response from AI.";
  }
};
