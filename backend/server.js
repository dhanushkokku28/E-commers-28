const app = require('./app')
const connectDb = require('./db/db')

// Load environment variables
require('dotenv').config({ path: __dirname + '/config/.env' })

// Connect DB
connectDb()

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
    console.log(`error: ${err.message}`)
    console.log(`shutting down the server for handling uncaught exception`)
})

// Start server
const server = app.listen(process.env.PORT || 5000, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT || 5000}`)
})

// Unhandled promise rejection
process.on('unhandledRejection', (err) => {
    console.log(`server is shutting down for ${err.message}`)
    server.close(() => {
        process.exit(1)
    })
})
