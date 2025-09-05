import React from 'react'
import Navbar from '../shared/Navbar';
import '../css/legal.css';
import Footer from '../shared/Footer/Footer';

export const PrivacyPolicy = () => {
  return (
    <article>
        <Navbar/>
        <div className="legal-container">
      <h1>Privacy Policy for Aurateria</h1>
      <p className="last-updated">Effective Date: July 31, 2025</p>

      <p>Your privacy is important to us. This Privacy Policy outlines how Aurateria collects, uses, and protects your information.</p>

      <h2>1. Information We Collect</h2>
      <ul>
        <li>Personal Information: Name, email, phone number, etc.</li>
        <li>Usage Data: Pages visited, time on site, and clicks</li>
        <li>Technical Data: IP address, browser type, device</li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>Provide and improve our services</li>
        <li>Respond to your inquiries</li>
        <li>Send important updates, offers, or newsletters (opt-in only)</li>
        <li>Ensure security and detect fraud</li>
      </ul>

      <h2>3. Sharing of Information</h2>
      <p>We do not sell your data. Your information is only shared:</p>
      <ul>
        <li>With trusted service providers who assist us</li>
        <li>When required by law</li>
        <li>With your explicit consent</li>
      </ul>

      <h2>4. Cookies</h2>
      <p>We use cookies to enhance user experience and gather analytics. You can modify your browser settings to decline cookies if preferred.</p>

      <h2>5. Data Security</h2>
      <p>We use secure servers, SSL encryption, and restricted access to protect your data.</p>

      <h2>6. Your Rights</h2>
      <ul>
        <li>Request a copy of your personal data</li>
        <li>Ask us to correct or delete your data</li>
        <li>Opt out of marketing communications at any time</li>
      </ul>

      <h2>7. Children's Privacy</h2>
      <p>We do not knowingly collect information from children under 13. If we learn we have, we will delete it immediately.</p>

      <h2>8. Changes to Policy</h2>
      <p>We may update this Privacy Policy periodically. You are advised to review it regularly.</p>

      <h2>9. Contact Us</h2>
      <p>📧 privacy@aurateria.com or 📧 contact@aurateria.com</p>
    </div>

    <Footer/>
    </article>
  );
};
