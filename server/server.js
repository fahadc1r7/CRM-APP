require('dotenv').config()
const express = require("express")
const mongoose = require("mongoose")
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())         

mongoose.connect(process.env.MONGO_URL)
  .then(()=> console.log('MongoDB connected'))
  .catch(err=>console.log('Connection error:',err))

app.get('/',(req, res)=>res.send('API running'))

const auth = require('./middleware/auth')

app.use('/api/customers', auth, require('./routes/customers'))
app.use('/api/auth', require('./routes/auth'))

const PORT = process.env.PORT || 5000
app.listen(PORT,()=>console.log(`Server running at ${PORT}`))