require('express-async-errors')
const express = require('express')
const app = express()
const products = require('./routes/products')
const connectDB = require('./db/connect')
const notFound = require('./middleware/not-found')
const errorHandlerMiddleware = require('./middleware/error-handler')
require('dotenv').config()


app.use(express.json())

app.get('/', (req , res ) => {
    res.send('<h1>home page</h1><a href = "/api/store/products">products</a>')
})

app.use('/api/store/products', products)

app.use(notFound)
app.use(errorHandlerMiddleware)





const port = 5000

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
         app.listen(port , (req, res) => console.log(`server listening on port ${port}...`))
    } catch (error) {
        res.send(error)
    }
}

start()

