import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-creator">
          Created by Abhinav Todishetty
        </div>
        <div className="footer-email">
          Email: <a href="mailto:abhinavkanna465@gmail.com">abhinavkanna465@gmail.com</a>
        </div>
        <div style={{ marginTop: '8px', fontSize: '12px', color: '#94a3b8' }}>
          Hospital Management System &copy; 2024. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;