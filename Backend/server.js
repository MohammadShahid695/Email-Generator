// server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
const port = 5000;

// Enable CORS (Cross-Origin Resource Sharing)
app.use(cors());

// Middleware to parse JSON requests
app.use(bodyParser.json());

// Simple email generation logic (this is where you would use your Groq API or similar)
async function generateEmail(prompt) {
  // For simplicity, returning a static email content. You can replace this logic
  return `Dear [Recipient],

  ${prompt}

  Best Regards,
  AI Email Generator`;
}

// Route to handle email generation
app.post("/generate-email", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  try {
    const emailContent = await generateEmail(prompt);
    res.json({ email: emailContent });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate email" });
  }
});

// Route to send the email using Nodemailer
app.post("/send-email", async (req, res) => {
  const { recipient, emailContent } = req.body;

  console.log("Received email data:", req.body); // Log the request data for debugging

  if (!recipient || !emailContent) {
    return res
      .status(400)
      .json({ error: "Recipient and email content are required" });
  }

  try {
    // Create the transporter (Gmail example)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD, // Use app password for Gmail
      },
    });

    // Email content (for testing purposes)
    const mailOptions = {
      from: process.env.EMAIL, // Sender's email
      to: recipient, // Recipient's email
      subject: "AI Generated Email",
      text: emailContent, // The generated email content
    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.json({ message: "Email sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error); // Log the error
    res
      .status(500)
      .json({ error: "Failed to send email", details: error.message });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
