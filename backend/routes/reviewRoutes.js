import express from 'express';
import Review from '../models/Review.js';
import User from '../models/userModel.js';  // Import User model here

const router = express.Router();

// Create a review
router.post('/', async (req, res) => {
  const { productId, userId, rating, comment } = req.body;
  try {
    const review = new Review({ productId, userId, rating, comment });
    await review.save();
    // Send success response with success flag and message
    res.status(201).json({ success: true, message: "Review submitted successfully" });
  } catch (err) {
    // Send error response with success flag false
    res.status(400).json({ success: false, message: err.message });
  }
});

// Get reviews for a specific product with user info populated
router.get('/:productId', async (req, res) => {
  try {
    // Populate userId field with 'name' from User model
    const reviews = await Review.find({ productId: req.params.productId })
                                .populate('userId', 'name');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
