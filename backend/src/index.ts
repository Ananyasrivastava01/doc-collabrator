import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import routes from './routes';
import fs from 'fs';

export const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', routes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
