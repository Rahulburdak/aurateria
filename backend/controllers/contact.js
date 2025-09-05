import db from '../db.js';
// const nodemailer = require('nodemailer');
import nodemailer from 'nodemailer';



const transporter = nodemailer.createTransport({
    //   service: 'smtp.hostinger.com',
    host: 'smtp.hostinger.com',
    port: 465,
    secure: true, 
    auth: {
    
    user: `${process.env.EMAIL}`,
    pass: `${process.env.EMAIL_PASSWORD}`,
    },
    });
    
    // Function to send email
    const sendEmail = (name, userEmail, message  , contact , subject) => {
        const mailOptions = {
          from: `${process.env.EMAIL}`, 
          to: `${process.env.EMAIL}`,   
          subject: `New Contact Form Submission from ${name}`,
          text: `
            name: ${name}
            email: ${userEmail}
            message: ${message}
             
            contact : ${contact},
            subject : ${subject},
          `,
          replyTo: userEmail 
        };
      
        transporter.sendMail(mailOptions, (error, info) => {
          if (error) {
            console.log('Error occurred:', error);
          } else {
            console.log('Email sent:', info.response);
          }
        });
      };
      


const contactController = (req, res) => {
  console.log(req.body , 'logged');
  
    const { name, email, message , contact , subject} = req.body;
  
    if (!name || !email || !message || !contact || !subject) {
      return res.status(400).send('All fields are required');
    }
  
    const query = 'INSERT INTO contact_form (name, email, message, contact , subject ) VALUES (?, ?, ? , ?, ?)';
    db.query(query, [name, email, message, contact , subject], (err, result) => {
      if (err) {
        console.error('Error inserting into database:', err);
        return res.status(500).send('Error saving form data');
      }
  
      console.log('Form data saved to MySQL:', result);
  
      sendEmail(name, email, message , contact , subject);
  
      res.status(200).send('Form submitted successfully');
    });
  }

  export { contactController };