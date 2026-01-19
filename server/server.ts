import express, { Request, Response } from 'express';

const app = express();
const PORT = 3302;

app.get('/', (_req: Request, res: Response) => {
    res.send('Zuma-like Backend Service is Running (TypeScript)!');
});

// Bind to 0.0.0.0 for Docker compatibility
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend Server is running on port ${PORT}`);
});
