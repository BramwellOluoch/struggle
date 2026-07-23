// IMPORTS
const express = require('express');
const cors = require('cors');

// INIT APP
const app = express();
const PORT = 3000;

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// TEMP STORAGE (replace with database later)
let bookings = [];

/*
========================================
HOME ROUTE
========================================
*/
app.get('/', (req, res) => {
    res.send('Tourism Backend is Running...');
});

/*
========================================
CREATE BOOKING
========================================
*/
app.post('/book', (req, res) => {
    const { name, packageName, days, total } = req.body;

    // VALIDATION
    if (!name || !packageName || !days || !total) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const booking = {
        id: bookings.length + 1,
        name,
        packageName,
        days,
        total,
        status: "Pending Payment",
        date: new Date()
    };

    bookings.push(booking);

    res.status(201).json({
        message: "Booking created successfully",
        booking
    });
});

/*
========================================
GET ALL BOOKINGS (ADMIN)
========================================
*/
app.get('/bookings', (req, res) => {
    res.json(bookings);
});

/*
========================================
SIMULATE CARD PAYMENT
========================================
*/
app.post('/pay', (req, res) => {
    const { bookingId } = req.body;

    const booking = bookings.find(b => b.id === bookingId);

    if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
    }

    booking.status = "Paid";

    res.json({
        message: "Payment successful (simulated)",
        booking
    });
});

/*
========================================
START SERVER
========================================
*/
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});