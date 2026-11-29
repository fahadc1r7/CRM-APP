const mongoose = require('mongoose')

const customerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: String,
    phone: String,
    company:String,
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, default: 'lead' }
}, { timestamps: true })

module.exports = mongoose.model('Customer', customerSchema)