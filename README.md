# 🛡️ InsureConnect

A role-based insurance platform that connects clients with insurance agents.

Clients discover agents, send insurance requests and track responses. Agents manage their clients through a dashboard with a Kanban board. Admins control policies, companies, users and requests across the whole platform.

---

## ✨ Features

### 👤 Client
- Browse published agents with search and filters (name, city, insurance type)
- View agent public profiles, including company and specialisations
- Send structured insurance requests through a modal form
- Track requests (Pending, Responded, Closed) and mark them as done
- Compare two policies side by side with automatic winner highlighting
- Use the Insurance Need Analyzer, a 4-step wizard that gives personalised recommendations
- Explore policies and use the premium calculator

### 🧑‍💼 Agent
- Create and publish a professional profile (city, license, company, insurance types, about)
- View incoming client requests and reply inline
- Organise clients on a drag-and-drop **Kanban board**: New Requests → In Discussion → Policy Issued → Done
- Search and filter cards by client name and insurance type

### 🛠️ Admin
- Dashboard with platform statistics
- Full CRUD for insurance **policies** and **companies**
- View and deactivate agents and clients
- Monitor all requests across the platform

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (ES6+), Fetch API |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas with Mongoose |
| Authentication | JWT (jsonwebtoken), bcryptjs |
| Security | helmet, cors, role-based middleware |
| Config | dotenv |

---

## 🏗️ Architecture

The backend follows an **MVC + Service Layer** pattern:

```
Request → Routes → Middleware → Controller → Service → Model → MongoDB
```

- **Routes** map URLs to controllers
- **Middleware** verifies the JWT and checks roles (`verifyToken`, `isAgent`, `isAdmin`)
- **Controllers** handle the request and response
- **Services** contain the business logic
- **Models** define the Mongoose schemas

---

## 📁 Project Structure

```
insureconnect/
├── backend/
│   ├── index.js
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── models/         # user.js, policy.js, company.js
│       ├── services/       # user, agent and policy services
│       ├── controller/     # user, agent and policy controllers
│       ├── middleware/     # JWT and role guards
│       └── routes/         # user.routes.js
├── frontend/
│   ├── sam.html            # landing page
│   ├── signup.html / login.html
│   ├── agents.html         # client dashboard
│   ├── myrequests.html     # client request tracking
│   ├── agentdash.html      # agent dashboard + Kanban
│   ├── agentpf.html        # agent profile
│   ├── agentpublic.html    # public agent profile
│   ├── admindash.html      # admin dashboard
│   ├── compare.html        # policy comparison
│   ├── analyzer.html       # insurance need analyzer
│   └── policies.html, utilities.html, clientpf.html
└── README.md

 API Overview

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/v1/user/register` | Public | Register a user |
| POST | `/v1/user/login` | Public | Login and receive a JWT |
| GET | `/v1/agents` | Authenticated | Browse published agents |
| POST | `/v1/request` | Client | Submit an insurance request |
| GET | `/v1/client/requests` | Client | View my requests |
| PATCH | `/v1/client/requests/:id/close` | Client | Mark a request as done |
| GET / POST | `/v1/agent/profile` | Agent | Get or save agent profile |
| GET | `/v1/agent/requests` | Agent | View incoming requests |
| POST | `/v1/agent/requests/:id/respond` | Agent | Respond to a request |
| GET | `/v1/policies` | Authenticated | List policies |
| GET | `/v1/companies` | Authenticated | List companies |
| GET | `/v1/admin/users` | Admin | List all users |
| POST / PUT / DELETE | `/v1/admin/policies` | Admin | Manage policies |
| POST / PUT / DELETE | `/v1/admin/companies` | Admin | Manage companies |
| GET | `/v1/admin/requests` | Admin | View all requests |
| PATCH | `/v1/admin/users/:id/deactivate` | Admin | Deactivate a user |

Protected routes expect the JWT in a `token` request header.

 Security

- Passwords are hashed with **bcrypt** and never stored in plain text
- **JWT** authentication with role-based access control (client, agent, admin)
- Secrets are kept in environment variables and excluded from Git
- **helmet** sets secure HTTP headers and **cors** controls cross-origin access


 Future Enhancements

- Real-time chat between clients and agents (Socket.io)
- Claim submission and approval workflow
- AI-powered policy recommendations and agent matching
- Email notifications for new requests and responses
- Deployment with a hosted backend and environment-based API URL


## 👩‍💻 Author

**YOUR NAME**
B.Tech Information Technology, Amal Jyothi College of Engineering
[GitHub](https://github.com/YOUR-USERNAME) · [LinkedIn](https://linkedin.com/in/YOUR-PROFILE)
