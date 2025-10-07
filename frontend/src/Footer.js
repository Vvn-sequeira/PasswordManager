import React from "react";
import "./Style/Footer.css"
export default function Footer() {
  return <div className="footer">
<div className="footer-section">
    <h4>About</h4>
    <p>ManagePassword helps you securely store and manage your passwords.</p>
    <br></br>
    <p>We focus on your privacy ,all your password will be encrypted before pushing it to the Data base. </p>
    <p>We care about you  and your privacy ...</p>
</div>
<div className="footer-section">
    <h4>Links</h4>
    <a href="/privacy">Privacy Policy</a>
    <br />
    <a href="/terms">Terms of Service</a>
</div>
<div className="footer-section">
    <h4>Contact</h4>
    <p>Email: support@managepassword.com</p>
    <p>Email: support@managepassword.com</p>
    <p>Email: support@managepassword.com</p>
    <p>Email: support@managepassword.com</p>
</div>

  </div>;
}
