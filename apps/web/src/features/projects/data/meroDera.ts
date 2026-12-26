import type { Project } from "../types/project";
import meroDeraImg from "@/assets/images/projects/optimized/Mero_Dera.jpeg";

export const meroDeraProject: Project = {
  slug: "mero-dera",
  title: "MERO DERA (मेरो डेरा)",
  category: "Full-Stack Development & PropTech",

  description:
    "A Nepal-focused rental and PG management platform built with Django REST Framework, MySQL, and Flutter. Its current foundation includes live authentication, multi-owner property services, and an independently secured Platform Admin backend.",

  overview:
    "MERO DERA is an actively developed platform designed to bring more structured and auditable workflows to Nepal's room, flat, PG, and hostel rental sector. Its architecture separates public user accounts from Platform Admin identities and establishes a foundation for organization-level data isolation, property inventory management, and future tenancy and financial workflows. The current application includes a live authentication flow, backend organization and property services, a mock-backed Flutter inventory interface, and a dedicated Platform Admin security API. Billing, payments, tenancy management, utility tracking, and other core rental workflows remain under development.",

  problem:
    "Rental management in Nepal often relies on informal agreements, paper records, and manually maintained rent and utility information. These practices can make it difficult to maintain consistent records, establish accountability, and resolve payment or maintenance disputes. MERO DERA aims to provide a structured digital foundation for property owners and tenants.",

  solution:
    "MERO DERA uses a modular Django backend and a Flutter Android/Web client. Public users and Platform Administrators operate through separate identity and authentication systems. Organization and property services enforce ownership boundaries through transactional database operations, while the Platform Admin backend provides dedicated MFA, audit integrity, encrypted messaging infrastructure, and layered throttling. The broader rental-management modules are being developed incrementally.",

  architecture:
    "A modular monolithic backend built with Django and Django REST Framework, backed by MySQL 8 InnoDB, with Valkey used by the Platform Admin throttling layer. A Flutter application using Riverpod and GoRouter targets Android and Web. Public authentication is connected to the backend; inventory screens currently use an in-memory mock store. The Platform Admin API is implemented independently of the public authentication system, but its frontend portal and production infrastructure are not yet available.",

  architectureBlocks: [
    {
      title: "Flutter Client",
      description:
        "Flutter application targeting Android and Web, using Riverpod for state management and GoRouter for navigation. Authentication is connected to the backend, while property inventory screens currently use mock in-memory data.",
    },
    {
      title: "Public Authentication",
      description:
        "Django REST Framework authentication endpoints provide registration, login, token refresh, logout, and authenticated profile retrieval using SimpleJWT.",
    },
    {
      title: "Core Domain Services",
      description:
        "Organization, property, room, and bed models are supported by transactional service-layer operations and ownership-isolation checks. Corresponding public HTTP APIs and live Flutter integration are not yet implemented.",
    },
    {
      title: "Platform Admin Security",
      description:
        "A separate Platform Admin identity and API layer provides isolated JWT authentication, TOTP MFA, recovery codes, hash-chained audit records, an encrypted transactional outbox, and Valkey/MySQL-backed throttling.",
    },
    {
      title: "Data and Infrastructure",
      description:
        "MySQL 8 InnoDB provides relational persistence and transactional locking. Valkey supports the Platform Admin throttling layer. Production AWS services, deployment infrastructure, and operational automation remain outstanding.",
    },
  ],

  technologies: [
    "Python",
    "Django 5.2",
    "Django REST Framework",
    "MySQL 8",
    "Flutter",
    "Dart",
    "Riverpod",
    "GoRouter",
    "SimpleJWT",
    "PyJWT",
    "Valkey",
    "Redis",
    "PyOTP",
    "Cryptography",
    "Fernet",
    "RSA-OAEP",
    "AES-256-GCM",
  ],

  features: [
    "Public email and phone-based registration and authentication with JWT access and refresh tokens.",
    "Flutter authentication integration with single-flight token refresh and secure-storage abstractions.",
    "Separate public-user and Platform Admin identity and authentication systems.",
    "Organization, property, room, and bed models with transactional service-layer ownership isolation.",
    "Dedicated Platform Admin API with role-based authorization and mandatory TOTP multi-factor authentication.",
    "PBKDF2-SHA256-based recovery codes and encrypted TOTP secret storage.",
    "Tamper-evident SHA-256 hash-chained Platform Admin audit records with strict data sanitization.",
    "RSA-OAEP and AES-256-GCM encrypted transactional outbox with separate API encryption and worker decryption responsibilities.",
    "Valkey Lua-based rolling-window throttling with durable MySQL fallback.",
    "Flutter Android and Web application with responsive navigation and connectivity awareness.",
  ],

  challenges: [
    "Designing separate authentication and authorization boundaries for public users and privileged Platform Administrators.",
    "Enforcing multi-owner data isolation through service-layer checks and transactional InnoDB locking without relying on native MySQL row-level security.",
    "Designing tamper-evident audit records with hash-chain verification and controlled audit-data sanitization.",
    "Separating transactional outbox encryption and decryption responsibilities between API handlers and background workers.",
    "Implementing atomic Valkey-based rolling-window throttling with durable MySQL fallback.",
    "Managing the gap between a broad product specification and the incremental implementation of its backend, frontend, and operational infrastructure.",
  ],

  future: [
    "Complete organization and property HTTP APIs and connect the Flutter inventory screens to live backend services.",
    "Finalize multi-owner role-based authorization and its governance requirements.",
    "Implement tenancy creation, tenant invitations, occupancy tracking, and effective-dated rent configuration.",
    "Build billing, payment reconciliation, financial ledgers, refunds, reversals, and conservation-enforced accounting.",
    "Implement electricity and water meter readings with property-level utility tariffs.",
    "Develop complaints, maintenance workflows, messaging, and owner/tenant dashboards.",
    "Build the Platform Admin web interface and complete pending backend security reviews and live MySQL integration tests.",
    "Add protected media uploads, automated testing pipelines, CI/CD, and deployment infrastructure.",
    "Provision and validate production services, including AWS KMS/SES, TLS, Valkey, database permissions, backups, and monitoring.",
  ],

  image: meroDeraImg,
  screenshots: [meroDeraImg],

  github: "https://github.com/PanditBikesh/MeroDera",
  demo: "",

  year: "2026",
  status: "Active Development — Pre-Production",
  featured: true,
};