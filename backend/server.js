import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000;

// middlewares
app.use(cors())
app.use(express.json())

// Base Route for testing
app.get('/api/health', (req, res) => {
    res, json({ status: "Backend API is running smoothly." })
});

app.listen(PORT, () => {
    console.log(`Server is running in Port ${PORT}`)
})
