import db from '../db.js';
import nodemailer from 'nodemailer';

// Email setup
const transporter = nodemailer.createTransport({
  host: 'smtp.hostinger.com',
  port: 465,
  secure: true,
  auth: {
    user: `${process.env.EMAIL}`,
    pass: `${process.env.EMAIL_PASSWORD}`,
  },
});

// Email function
const sendApplicationEmail = (data) => {
  const {
    first_name, last_name, dob, phone, address,
    state, pincode, apply_for , resume
  } = data;

  const mailOptions = {
    from: `${process.env.EMAIL}`,
    to: `${process.env.EMAIL}`,
    subject: `New Job Application - ${first_name} ${last_name}`,
    text: `
      Name: ${first_name} ${last_name}
      DOB: ${dob}
      Phone: ${phone}
      Address: ${address}
      State: ${state}
      Pincode: ${pincode}
      Applying For: ${apply_for}
      resume : ${process.env.MY_URL}/uploads/${resume}
     
    `,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log('Error sending email:', error);
    } else {
      console.log('Email sent:', info.response);
    }
  });
};

// Controller


const applyController = (req, res) => {
  const {
    first_name, last_name, dob, phone,
    address, state, pincode, apply_for
  } = req.body;

  // Validation
  if (!first_name || !last_name || !dob || !phone || !address || !state || !pincode || !apply_for) {
    return res.status(400).send('All fields are required');
  }

  // Resume file name
  const resume = req.file?.filename || null;
  let emailData = { ...req.body , resume}
  const query = `
    INSERT INTO applications 
    (first_name, last_name, dob, phone, address, state, pincode, apply_for, resume) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const values = [
    first_name, last_name, dob, phone,
    address, state, pincode, apply_for, resume
  ];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error('Database insert error:', err);
      return res.status(500).send('Failed to submit application');
    }
    
    sendApplicationEmail(emailData); 
    res.status(200).send('Application submitted successfully');
  });
};


export { applyController };
