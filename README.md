DisiSolves
Internal IT Knowledge Base & Troubleshooting Platform for DISI

1. Project Overview
   DisiSolves is an internal, web-based troubleshooting and knowledge management platform developed for Digital Imaging and Scanning International (DISI). The system provides DISI staff with guided solutions to common operational and IT-related issues, enabling faster resolution and reducing dependency on direct IT support for routine problems. The platform serves both as:

* An operational support tool for DISI staff
* A knowledge repository for institutional IT processes and recurring issues

2. Business Problem
   DISI experiences a high volume of repetitive IT support requests originating from clerks and operational staff. Many of these issues are minor and easily resolvable, but due to the absence of a centralized reference system, they frequently require IT intervention. This results in:

* Increased workload for the IT department
* Delayed resolution of basic operational issues
* Loss of undocumented institutional knowledge

3. Proposed Solution
   DisiSolves addresses this challenge by providing a self-service troubleshooting platform where staff can:

* Search for known issues and resolutions
* Follow step-by-step troubleshooting guides
* Access supporting images and documentation
* Escalate issues only when necessary, with better context

4. Key Objectives

* Reduce repetitive IT support tickets
* Improve turnaround time for common issues
* Centralize IT knowledge and best practices
* Empower staff through self-service support
* Improve operational efficiency across departments

5. Core Features

* Categorized Issue Library – Issues organized by system, department, or process
* Search Functionality – Quick access to solutions
* Troubleshooting Guides – Clear, step-by-step documentation
* File Upload Support – Screenshots and reference files
* Internal Access Only – Restricted to DISI staff

6. Technology Stack
   Frontend Technologies

* HTML – Application structure
* CSS – Styling and layout
* JavaScript – Client-side interactivity

Backend Technologies

* Node.js – Server-side runtime environment
* Express.js – Web application framework
* TypeScript – Type-safe backend development
* XAMPP / MySQL – Database for questions, answers, activities, and users

Storage & Configuration

* Local File Storage – Uploads and reference materials
* dotenv – Environment variable management

Development Tools

* Git & GitHub – Version control and collaboration
* npm – Dependency management

7. High-Level Project Structure
   DISISSOLVES/
   ├── client/           # Frontend application
   │   ├── public/
   │   └── src/
   ├── server/           # Backend (Express + TypeScript)
   ├── uploads/          # Uploaded reference files
   ├── database/         # MySQL database schema and scripts
   ├── .env              # Environment configuration
   ├── package.json
   └── README.md

8. Installation & Setup
   Prerequisites

* Node.js (v18 or higher recommended)
* npm
* Git
* XAMPP installed and running for MySQL database

Setup Instructions
a. Clone the repository: git clone <repository-url>
b. Navigate to the project directory: cd DISISSOLVES
c. Install dependencies: npm install
d. Create a `.env` file and configure required environment variables, including database credentials.
e. Start MySQL from XAMPP and ensure the database is running.
f. Start the development server: npm run dev
g. Access the application locally via the configured port.

9. Usage Guidelines

* Staff should consult DisiSolves before contacting IT support
* If a documented solution exists, follow the outlined steps
* Escalate unresolved issues with reference to attempted solutions

10. Future Enhancements
* Versioned documentation updates
* Email intergration
