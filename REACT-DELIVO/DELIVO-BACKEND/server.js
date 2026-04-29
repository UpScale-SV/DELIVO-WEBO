const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./Models/User');
const Shipment = require('./Models/Shipment');

const app = express();

app.use(cors());
app.use(express.json());

// DB connect
mongoose.connect('mongodb://127.0.0.1:27017/Delivoweb')
  .then(() => console.log('Connected to MongoDB successfully'))
  .catch((err) => console.error(err));


// ================= AUTH =================

// Register
app.post('/register', async (req, res) => {
  try {
    const { username, password, role } = req.body;

    const exist = await User.findOne({ username });
    if (exist) return res.status(400).json({ message: "User exists" });

    const user = new User({ username, password, role });
    await user.save();

    res.json({ message: "Registered" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid" });
    }

    res.json({
      user: {
        id: user._id,
        username: user.username,
        role: user.role
      }
    });

  } catch {
    res.status(500).json({ message: "Server error" });
  }
});


// ================= SHIPMENT =================

// CREATE (with userId)
app.post('/create-shipment', async (req, res) => {
  try {
    const { pickup, destination, type, weight, userId } = req.body;

    const shipment = new Shipment({
      pickup,
      destination,
      type,
      weight,
      userId, // 🔥 IMPORTANT
      status: "In Transit"
    });

    await shipment.save();

    res.json({
      success: true,
      trackingId: "TRK" + shipment._id
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// GET ALL (driver)
app.get('/jobs', async (req, res) => {
  const data = await Shipment.find().sort({ createdAt: -1 });
  res.json(data);
});


// 🔥 NEW: GET USER ORDERS
app.get('/my-orders/:userId', async (req, res) => {
  try {
    const data = await Shipment.find({ userId: req.params.userId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// UPDATE STATUS
app.put('/update-status/:id', async (req, res) => {
  try {
    const updated = await Shipment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json({ success: true, data: updated });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ================= SERVER =================
app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});