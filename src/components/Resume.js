import React from 'react'

function Resume() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px", lineHeight: "1.6" , backgroundColor: "#6fc3e7ff",marginLeft: "450px"}}>
      <h1>Shubhangi daragade</h1>
      <p>
        <b>Phone:</b> +91 8830707094 <br />
        <b>Email:</b>{" "}
        <a href="daragadeshubhangi2004@gmail.com">daragadeshubhangi2004@gmail.com</a> <br />
        
        <br />

      </p>
      <hr />
      <h2>Education</h2>
      <p>
        <b>Bachelor of Technology in Computer Science & Engineering</b> (2022–2026) <br />
        D.Y. Patil College of Engineering and Technology, Kolhapur <br />
        <b>CGPA:</b> 7/10
      </p>
      <hr />
      <h2>Experience</h2>
      <ul>
        <li>
          <b>Full Stack Developer Intern</b> | Prasunet Pvt. Ltd (Mar 2025 – Apr 2025)
          <ul>
            <li>Developed an AI-Based Personal Finance Advisor</li>
            <li>Built financial dashboard with React.js, Node.js, Express.js</li>
            <li>Integrated AI-driven recommendation engine using Flask</li>
          </ul>
        </li>
        <li>
          <b>Frontend Developer Intern</b> | Softron (Jun 2024 – Jul 2024)
          <ul>
            <li>Developed Cryptocurrency Tracker using React.js</li>
            <li>Integrated CoinGecko API for live data</li>
            <li>Used Redux for performance optimization</li>
          </ul>
        </li>
      </ul>
      <hr />
      <h2>Projects</h2>
      <ul>
        <li>
          <b>AgriGuard</b> – AI-driven Crop Disease Prediction System <br />
          <b>Tech Stack:</b> HTML, CSS, JS, TensorFlow, Flask, PHP, MySQL
        </li>
        <li>
          <b>Cryptocurrency Tracker</b> – Real-time crypto prices with CoinGecko API <br />
          <b>Tech Stack:</b> React.js, Redux
        </li>
      </ul>
      <hr />
      <h2>Skills</h2>
      <p>
        <b>Languages:</b> C, Java, Python, SQL, C++ <br />
        <b>Framework:</b> React.js <br />
        <b>Web:</b> HTML, CSS, PHP, JavaScript <br />
        <b>Tools:</b> Git, GitHub, VS Code, Power BI
      </p>
      <hr />
      <h2>Achievements</h2>
      <ul>
        <li>1st Prize – Capstone Project Competition</li>
      </ul>
      <hr />
      <h2>Certifications</h2>
      <ul>
        <li>Web Development Bootcamp | Coursera (2024)</li>
        <li>Networking Essentials | Cisco Networking Academy (2024)</li>
      </ul>
    </div>
  )
}

export default Resume;
