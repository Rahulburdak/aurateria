const express = require('express');
const app = express();
const contact = require('./routes/contact')
const apply = require('./routes/apply')
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const corsOptions = {
  origin: 'http://localhost:3000', // Your frontend origin (no '*')
  credentials: true,               // Allow cookies / credentials
};

app.use(cors(corsOptions));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());



app.use('/api', contact);
app.use('/api/apply', apply);

app.get('/', (req, res) => {
  res.send('Hello Developer');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
