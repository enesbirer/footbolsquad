// Express sunucusu
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const playerRoutes = require('./routes/playerRoutes');
const compareRoutes = require('./routes/compareRoutes');
const transferRoutes = require('./routes/transferRoutes');
const statsRoutes = require('./routes/statsRoutes');
const errorHandler = require('./middleware/errorMiddleware');
const teamRoutes = require('./routes/teamRoutes');
const squadRoutes = require('./routes/squadRoutes');
const fixturesRoutes = require('./routes/fixturesRoutes');
const matchesRoutes = require('./routes/matchesRoutes');
const logRoutes = require('./routes/logRoutes');
const userRoutes = require('./routes/userRoutes');
const seedController = require('./controllers/seedController');

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.post('/api/seed-fixtures', seedController.seedFixtures); // Internal seed route
app.use('/api', playerRoutes);
app.use('/api', compareRoutes);
app.use('/api', transferRoutes);
app.use('/api', statsRoutes);
app.use('/api', teamRoutes);
app.use('/api', squadRoutes);
app.use('/api', fixturesRoutes);
app.use('/api', matchesRoutes);
app.use('/api', logRoutes);
app.use('/api', userRoutes);

// Health
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Serve frontend SPA
const frontendDir = path.join(__dirname, '..', 'project');
app.use(express.static(frontendDir));
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) return res.status(404).json({ success: false, message: 'Not Found' });
  res.sendFile(path.join(frontendDir, 'index.html'));
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
