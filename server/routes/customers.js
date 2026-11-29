const router = require('express').Router()
const Customer = require('../models/Customer')

router.get('/', async (req, res) => {
    try {
        const customers = await Customer.find({ user: req.userId }).sort({ createdAt: -1 })
        res.json(customers)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

router.post('/', async (req, res) => {
    try {
        const { name, email, phone, company, status } = req.body
        const customer = await Customer.create({
            name, email, phone, company, status,
            user: req.userId
        })
        res.status(201).json(customer)
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
})

router.put('/:id', async (req, res) => {
    try {
        const { name, email, phone, company, status } = req.body
        const customer = await Customer.findOneAndUpdate(
            { _id: req.params.id, user: req.userId },
            { name, email, phone, company, status },
            { new: true, runValidators: true }
        )
        if (!customer) return res.status(404).json({ message: 'Customer not found' })
        res.json(customer)
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const customer = await Customer.findOneAndDelete({ _id: req.params.id, user: req.userId })
        if (!customer) return res.status(404).json({ message: 'Customer not found' })
        res.json({ message: 'Customer deleted' })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

module.exports = router