import React from 'react';
import '../css/legal.css';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer/Footer';

export const TermsAndConditions = () => {
  return (
    <article>
        <Navbar/>
        <div className="legal-container">
      <h1>Terms and Conditions for Aurateria</h1>
      <p className="last-updated">Last updated: July 31, 2025</p>

      <p>Welcome to Aurateria! These Terms and Conditions ("Terms") govern your use of our website, products, and services. By accessing or using our platform, you agree to be bound by these Terms.</p>

      <h2>1. Acceptance of Terms</h2>
      <p>By accessing our website or using our services, you agree to comply with and be legally bound by these Terms. If you do not agree, please refrain from using our services.</p>

      <h2>2. Services Offered</h2>
      <p>Aurateria provides software development, training programs, web and app design, SaaS platforms, and consulting services.</p>

      <h2>3. User Responsibilities</h2>
      <ul>
        <li>Misuse our platform or services</li>
        <li>Attempt to gain unauthorized access to our systems</li>
        <li>Violate any laws in connection with your use of our services</li>
      </ul>

      <h2>4. Intellectual Property</h2>
      <p>All content, branding, and software created or displayed by Aurateria are protected under copyright and intellectual property laws. You may not reuse or republish our content without prior written consent.</p>

      <h2>5. Payment and Refunds</h2>
      <p>All fees are clearly listed before any payment. Refunds are only processed if explicitly mentioned in a service agreement or in the case of billing errors.</p>

      <h2>6. Limitation of Liability</h2>
      <p>Aurateria is not liable for any indirect, incidental, or consequential damages arising from your use of our services.</p>

      <h2>7. Modifications</h2>
      <p>Aurateria reserves the right to update these Terms at any time. Continued use after changes implies acceptance of the new Terms.</p>

      <h2>8. Governing Law</h2>
      <p>These Terms are governed by the laws of Jaipur, Rajasthan, India.</p>

      <h2>9. Contact</h2>
      <p>📧 contact@aurateria.com</p>
    </div>

    <Footer/>
    </article>
  );
};