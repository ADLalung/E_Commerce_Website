import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { PrismaClient } from '@prisma/client';

dotenv.config()

const app = express()
const prisma = new PrismaClient()
const PORT = process.env.PORT || 5000;

// middlewares
app.use(cors())
app.use(express.json())

// Base Route for testing
app.get('/api/products', async (req, res) => {
    res.json({ status: "Backend API is running smoothly." })
    try {
        const products = await prisma.products.findMany()
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch products.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on Port ${PORT}`)
})
