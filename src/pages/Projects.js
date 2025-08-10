import React from 'react';

function Projects() {
  return (
    <div>
      <h2>My Projects</h2>

      {/* Project 1: Customer Product App */}
      <div className="project">
        <img src="/assets/project1.webp" alt="Customer Product App" />
        <h3>Customer Product App</h3>
        <p>
          A desktop application developed using C# and Windows Forms that manages customers and their preferred products. It uses LINQ queries and queues to simulate database joins and filtering.
        </p>
      </div>

      {/* Project 2: Real Estate Website */}
      <div className="project">
        <img src="/assets/project2.jpg" alt="Real Estate Website" />
        <h3>Real Estate Website</h3>
        <p>
          A clean, modern HTML/CSS-based website built for a local agent to showcase property listings. Designed with user-friendly navigation, responsive layout, and accessible design principles.
        </p>
      </div>

      {/* Project 3: Car Dealership Database */}
      <div className="project">
        <img src="/assets/project3.jpg" alt="Car Dealership Database" />
        <h3>Car Dealership & Auto Sales Database</h3>
        <p>
          A relational database project using Oracle SQL. Designed ERD, normalized tables, and created SQL queries to manage car inventory, sales transactions, and reporting for a dealership system.
        </p>
      </div>
    </div>
  );
}

export default Projects;
