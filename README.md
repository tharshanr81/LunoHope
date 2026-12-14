# LunoHope

**Connecting genuine needs with people who care.**

![Status](https://img.shields.io/badge/Development-Completed-brightgreen)
![Deployment](https://img.shields.io/badge/Deployment-Pending-orange)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![React](https://img.shields.io/badge/React-19-61DAFB)

## Overview

LunoHope is a full-stack crowdfunding and social assistance platform designed to connect individuals in need with people willing to help.

The platform aims to make charitable assistance more accessible, transparent and trustworthy through a centralized digital environment.

LunoHope was developed as an independent project with the intention of addressing real-world social problems, rather than as an academic requirement.

## The Story Behind LunoHope

Many people seek financial assistance through social media for medical emergencies, financial difficulties and other critical situations. However, these requests often fail to reach the right people.

At the same time, individuals willing to help may struggle to identify genuine requests.

LunoHope was created to bridge this gap by providing a structured platform where people can request assistance, submit supporting documents and connect with potential donors.

## Objectives

- Connect people in need with potential donors.
- Improve transparency in charitable contributions.
- Support genuine assistance requests through verification.
- Provide a simple and accessible user experience.
- Enable centralized platform administration.
- Encourage responsible and trustworthy charitable assistance.

## Key Features

### User Module

- User registration and authentication
- User profile management
- Assistance request creation
- Supporting document submission
- Request browsing and tracking
- Donation management
- Personal donation history
- Contact and support

### Donor Module

- Discover assistance requests
- View request details
- Access supporting information
- Track personal contributions
- Manage donation history

### Admin Module

- Centralized administration dashboard
- User management
- Assistance request management
- Document verification
- Donation monitoring
- Reports and analytics
- Contact message management
- Platform moderation

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack application framework |
| React 19 | User interface development |
| TypeScript | Type-safe development |
| Tailwind CSS | Responsive styling |
| Prisma ORM | Database management |
| PostgreSQL | Relational database |
| Supabase | Database infrastructure |
| Lucide React | User interface icons |
| Git & GitHub | Version control |

## Application Architecture

```text
LunoHope
    |
    +-- Presentation Layer
    |   +-- Public Website
    |   +-- User Dashboard
    |   +-- Admin Dashboard
    |
    +-- Application Layer
    |   +-- Authentication
    |   +-- Request Management
    |   +-- Donation Management
    |   +-- Verification
    |   +-- Reports and Analytics
    |
    +-- Data Layer
        +-- Prisma ORM
        +-- PostgreSQL
        +-- Supabase
```

## Design Principles

- Clean and intuitive user interface
- Responsive layouts across devices
- Accessible navigation
- Privacy-conscious data handling
- Modular application architecture
- Maintainable and scalable code structure

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL or a configured Supabase database
- Git

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd <repository-name>
```

Install dependencies:

```bash
npm install
```

Configure the required environment variables in a local `.env` file.

Generate the Prisma client:

```bash
npx prisma generate
```

Initialize the database according to the project's Prisma schema and migration configuration.

Start the development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

## Project Status

| Milestone | Status |
|---|---|
| Concept and planning | Completed |
| UI/UX design | Completed |
| Frontend development | Completed |
| Backend development | Completed |
| Database integration | Completed |
| Admin dashboard | Completed |
| Application development | Completed |
| Public deployment | Deferred |
| NGO collaboration | Deferred |

**Development completion date:** December 14, 2026

LunoHope has completed its development phase.

The application is currently not publicly deployed. The original vision was to make the platform available to a suitable NGO without charging for the software.

Public deployment and NGO collaboration have been deferred and may be revisited in the future.

Before public operation, the platform will require appropriate security reviews, legal compliance checks and operational arrangements.

## Future Possibilities

- Collaboration with NGOs and charitable organizations
- Public deployment
- Mobile application development
- Expanded assistance categories
- Enhanced verification mechanisms
- Food donation and redistribution
- Improved fraud prevention
- Multilingual support

These are potential future extensions rather than active development commitments.

## Learning Outcomes

Developing LunoHope provided practical experience in:

- Full-stack application development
- Real-world problem solving
- UI/UX design
- Database design and integration
- Authentication and authorization
- Administrative dashboard development
- Application architecture
- Version control and project management

## Author

**Tharshan R.**

B.Tech - Artificial Intelligence and Data Science

Independent Developer

## License

No open-source license has been specified at this time.

## Final Note

LunoHope began with a simple question:

What if technology could help genuine requests for assistance reach the people who are willing to help?

Although its public launch has been deferred, the completion of this application represents an important milestone in turning that idea into reality.

**Built with purpose, driven by hope.**
