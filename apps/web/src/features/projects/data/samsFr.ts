import samsImg from "@/assets/images/projects/optimized/SAMS.png";

import type { Project } from "../types/project";

export const samsFrProject: Project = {
  slug: "sams-fr",

  title: "SAMS-FR",

  category: "Full-Stack Development & Computer Vision",

  image: samsImg,

  status: "Academic Prototype",

  year: "2026",

  featured: true,

  github: "https://github.com/Upendra78/SAMS-FR",

  demo: "",

  description:
    "A full-stack student attendance management system integrating face recognition, liveness checks, role-based portals, and attendance reporting.",

  overview:
    "SAMS-FR is an academic full-stack attendance management system that combines facial recognition with web-based attendance workflows. It provides separate portals for administrators, faculty, and students, supporting face registration, attendance sessions, attendance records, analytics, and report generation. The system uses OpenCV-based face detection and recognition models with a Flask backend and React frontend.",

  problem:
    "Manual attendance processes can be time-consuming, difficult to audit, and vulnerable to proxy attendance and record-management errors. The project explores how computer vision and a centralized web application can support more efficient attendance workflows while maintaining role-specific access to attendance information.",

  solution:
    "The system combines a React frontend with a Flask REST API and MySQL database. Its facial-recognition workflow uses YuNet for face detection and SFace for generating facial embeddings, with cosine similarity used for matching. It also incorporates heuristic liveness checks, attendance-session management, duplicate-attendance prevention, role-based portals, analytics, and downloadable reports.",

  architecture:
    "SAMS-FR follows a client-server architecture. The React application provides role-specific interfaces, while a Flask backend handles authentication, business logic, attendance workflows, and computer-vision processing. MySQL stores application records, while OpenCV-based YuNet and SFace ONNX models support face detection and recognition.",

  architectureBlocks: [
    {
      title: "Frontend",
      description:
        "React-based portals for administrators, faculty, and students, providing attendance workflows, dashboards, and reporting interfaces.",
    },
    {
      title: "Backend API",
      description:
        "Flask REST API responsible for authentication, role-based access, attendance management, database operations, and report generation.",
    },
    {
      title: "Computer Vision",
      description:
        "OpenCV DNN with YuNet face detection and SFace facial embeddings, using cosine similarity for face matching.",
    },
    {
      title: "Database & Reporting",
      description:
        "MySQL-backed application records, attendance data, and report exports using OpenPyXL and ReportLab.",
    },
  ],

  technologies: [
    "Python",
    "Flask",
    "React",
    "TypeScript",
    "Vite",
    "OpenCV",
    "YuNet",
    "SFace",
    "ONNX",
    "DeepFace",
    "MySQL",
    "SQLAlchemy",
    "JWT",
    "Flask-Migrate",
    "Alembic",
    "OpenPyXL",
    "ReportLab",
  ],

  features: [
    "Separate administrator, faculty, and student portals",
    "Student face registration workflow",
    "Face detection using the YuNet model",
    "Facial embedding generation using SFace",
    "Cosine-similarity-based face matching",
    "Heuristic passive and active liveness checks",
    "Attendance session management",
    "Duplicate attendance prevention",
    "Role-based authentication and authorization",
    "Attendance analytics and dashboards",
    "Excel and PDF report generation",
  ],

  challenges: [
    "Integrating face detection, embedding generation, and face matching into a web-based attendance workflow.",
    "Managing authentication and role-specific permissions across administrator, faculty, and student portals.",
    "Coordinating attendance sessions and preventing duplicate attendance records.",
    "Implementing liveness heuristics while recognizing that they do not provide a cryptographic guarantee against spoofing.",
    "Managing biometric information responsibly, including the limitations of storing facial embeddings and profile images.",
  ],

  future: [
    "Encrypt biometric embeddings at rest and strengthen biometric data access controls.",
    "Improve liveness detection with more robust anti-spoofing techniques and independent evaluation.",
    "Introduce comprehensive automated tests and continuous integration.",
    "Improve deployment security with HTTPS, secure cookie configuration, and hardened authentication.",
    "Add monitoring, audit trails, and operational observability.",
    "Improve scalability and optimize computer-vision inference performance.",
    "Strengthen privacy controls, biometric retention policies, and user consent workflows.",
  ],

  screenshots: [
    samsImg,
  ],
};