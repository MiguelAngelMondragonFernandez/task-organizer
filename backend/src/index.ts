import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import './workers/sync.worker'; // Register worker

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// OAuth Routes Placeholder
app.get('/auth/google', (req, res) => {
  // Logic to redirect to Google OAuth
  res.send('Redirecting to Google OAuth...');
});

app.get('/auth/google/callback', (req, res) => {
  // Logic to handle Google OAuth callback
  res.send('Google OAuth Callback received');
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
