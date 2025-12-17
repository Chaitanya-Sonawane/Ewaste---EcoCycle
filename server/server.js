const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios'); // For interacting with any API, if needed

const app = express();
const port = 5000;

// Middleware to parse JSON requests
app.use(bodyParser.json());

// Example route to handle updating status
app.post('/api/updateStatus', async (req, res) => {
  const { wasteId, status, ecoPoints } = req.body;
  
  // Assuming you are calling the smart contract here
  try {
    // Smart contract interaction logic
    const result = await contract.methods.updateStatus(wasteId, status, ecoPoints).send({ from: yourAddress });

    // Respond back with success
    res.json({ success: true, message: 'Status updated successfully!' });
  } catch (error) {
    console.error('Error updating status:', error);
    res.json({ success: false, message: 'Error updating status.' });
  }
});

// Default route
app.get('/', (req, res) => {
  res.send('E-Waste Recycling Backend');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
