const express = require('express');
const app = express();
const connectDB = require('./config/db');
const dotenv = require('dotenv');
const productRoutes = require('./routes/productRoutes');

app.use(express.json());


// Load environment variables from .env file
dotenv.config();

const port = process.env.PORT ;

// Connect to the database
connectDB();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api', productRoutes);

app.listen(port, () => {
  console.log(`Product app listening at http://localhost:${port}`);
});