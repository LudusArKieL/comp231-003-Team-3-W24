require('dotenv').config();
const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const router = express.Router();

// Assuming you're using body-parser to parse JSON bodies
router.use(express.json());

router.post('/upgrade', async (req, res) => {
  const { token, userId } = req.body;

  try {
    // Ensure the token is present
    if (!token) {
      return res.status(400).send({ success: false, message: 'Token is not provided.' });
    }
    
    const charge = await stripe.charges.create({
      amount: 9900, // Amount in cents ($99.00)
      currency: 'usd',
      description: 'Upgrade to Premium Account',
      source: token, // Ensure this is the token id, not the full token object
    });

    // Placeholder: Implement updateUserToPremium to update the user status in your DB
    const userUpdated = await updateUserToPremium(userId);

    if (userUpdated) {
      res.send({ success: true, message: 'Account upgraded to Premium.' });
    } else {
      // Handle case where user update fails
      res.status(500).send({ success: false, message: 'Failed to update user status.' });
    }
  } catch (error) {
    // Send the error message from Stripe or your custom error
    res.status(500).send({ success: false, message: error.message });
  }
});

async function updateUserToPremium(userId) {
  // Implement your database update logic here
  // Return true if the update is successful, false if not
}

module.exports = router;
