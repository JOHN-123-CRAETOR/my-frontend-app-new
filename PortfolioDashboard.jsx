import React from 'react';

function PortfolioDashboard() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Welcome to My Portfolio!</h1>

      {/* About Me Section */}
      <section>
        <h2>About Me</h2>
        <p>Hello! I'm John, a web developer passionate about React and building amazing projects.</p>
      </section>

      {/* Projects Section */}
      <section>
        <h2>Projects</h2>
        <ul>
          <li>Portfolio Website - React, CSS</li>
          <li>Todo App - React, Local Storage</li>
          <li>Blog App - React, Node.js</li>
        </ul>
      </section>

      {/* Skills Section */}
      <section>
        <h2>Skills</h2>
        <p>React, JavaScript, HTML, CSS, Node.js</p>
      </section>

      {/* Contact Section */}
      <section>
        <h2>Contact Me</h2>
        <p>Email: john@example.com</p>
      </section>
    </div>
  );
}

export default PortfolioDashboard;

