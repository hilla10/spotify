import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { clerkMiddleware } from '@clerk/express';
import fileUpload from 'express-fileupload';
import path from 'path';
import cron from 'node-cron';
import fs from 'fs';

import connectDB from './lib/db.js';
import userRoutes from './routes/userRoute.js';
import authRoutes from './routes/authRoute.js';
import adminRoutes from './routes/adminRoute.js';
import songRoutes from './routes/songRoute.js';
import albumRoutes from './routes/albumRoute.js';
import statisticRoutes from './routes/statisticRoute.js';
import { createServer } from 'http';
import { initializeSocket } from './lib/socket.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const httpServer = createServer(app);

initializeSocket(httpServer);

// DB connection
await connectDB();

app.use(
  cors({
    origin: 'http://localhost:5000',
    credentials: true,
  })
);

app.use(express.json());

app.use(clerkMiddleware());

const __dirname = path.resolve();

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: path.join(__dirname, 'tmp'),
    createParentPath: true,
    limits: {
      fileSize: 10 * 1024 * 1024, // 10 mb max file size
    },
  })
);

const tempDir = path.join(process.cwd(), 'tmp');
// cron jobs
cron.schedule('0 * * * *', () => {
  if (fs.existsSync(tempDir)) {
    fs.readdir(tempDir, (err, files) => {
      if (err) {
        console.log('error', err);
        return;
      }
      for (const file of files) {
        fs.unlink(path.join(tempDir, file), (err) => {});
      }
    });
  }
});

// API Routes
// app.get('/', (req, res) => res.send('API is Working'));
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/songs', songRoutes);
app.use('/api/albums', albumRoutes);
app.use('/api/stats', statisticRoutes);

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));
  app.use('{*splat}', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../frontend/dist/index.html'));
  });
}

// error handler
app.use((error, req, res, next) => {
  res.status(500).json({
    message:
      process.env.NODE_ENV === 'production'
        ? 'Internal server error'
        : error.message,
  });
});

httpServer.listen(PORT, () =>
  console.log(`Server Running on http://localhost:${PORT}`)
);
