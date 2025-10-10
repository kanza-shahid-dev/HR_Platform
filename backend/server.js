import express from 'express';
import cors from 'cors';
import leaveRoute from './src/routes/leaveRoute.js'

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

app.use('/leave', leaveRoute);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;