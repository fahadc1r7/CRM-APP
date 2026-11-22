


const router = require('express').Router()
const Customer = require('../models/Customer')

router.get('/', async (req, res) => {
    try {
        const customers = await Customer.find()
        res.json(customers)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

router.post('/', async (req, res) => {
    try {
        const customer = await Customer.create(req.body)
        res.status(201).json(customer)
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
})

module.exports = router