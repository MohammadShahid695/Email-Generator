import React, { useState } from "react";
import axios from "axios";
import "./App.css"; // Optional, for custom styles

function App() {
  const [email, setEmail] = useState("");
  const [prompt, setPrompt] = useState("");
  const [recipient, setRecipient] = useState("");
  const [loading, setLoading] = useState(false);

  const generateEmail = async () => {
    setLoading(true);
    try {
      // Send the request to your backend (localhost)
      const response = await axios.post(
        "http://localhost:5000/generate-email",
        {
          prompt,
        }
      );

      setEmail(response.data.email); // Update the email state with the generated content
    } catch (error) {
      console.error("Error generating email:", error);
      setEmail("Error generating email");
    } finally {
      setLoading(false);
    }
  };

  const sendEmail = async () => {
    // Validate email format
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!recipient || !emailRegex.test(recipient)) {
      alert("Please enter a valid recipient email!");
      return;
    }

    // Call the backend to send the email
    try {
      const response = await axios.post("http://localhost:5000/send-email", {
        recipient,
        emailContent: email,
      });

      alert(response.data.message); // Response from the backend after sending the email
    } catch (error) {
      console.error("Error sending email:", error);
      alert("Failed to send the email.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">AI Email Generator</h1>

      <div className="max-w-lg w-full bg-white p-6 rounded-lg shadow-lg">
        <input
          type="email"
          placeholder="Recipient Email"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <textarea
          placeholder="Enter prompt for the email"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full h-40 p-4 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          onClick={generateEmail}
          disabled={loading}
          className="w-full py-3 bg-indigo-500 text-white font-semibold rounded-lg disabled:bg-gray-300 mb-4"
        >
          {loading ? "Generating..." : "Generate Email"}
        </button>

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Generated Email</h2>
          <textarea
            value={email}
            onChange={(e) => setEmail(e.target.value)} // Make it editable
            className="w-full h-40 p-4 border border-gray-300 rounded-lg bg-gray-50 mb-4"
          />
        </div>

        <button
          onClick={sendEmail}
          className="w-full py-3 bg-green-500 text-white font-semibold rounded-lg"
        >
          Send Email
        </button>
      </div>
    </div>
  );
}

export default App;
