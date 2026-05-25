# 🎬 CineReserve: Full-Stack Movie Reservation System

CineReserve is a premium, production-quality movie booking application built with **Spring Boot** and **React**. It offers a seamless experience for users to browse movies, select seats, and book tickets, while providing administrators with tools to manage the movie catalog and show schedules.

## 🚀 Tech Stack

### Backend
- **Framework**: Spring Boot 3.3.0
- **Security**: Spring Security + JWT (JSON Web Tokens)
- **Database**: MySQL
- **ORM**: Spring Data JPA / Hibernate
- **Build Tool**: Maven

### Frontend
- **Library**: React 19 + Vite
- **Styling**: Tailwind CSS 4.0 (Glassmorphism UI)
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router DOM
### Test
- http://localhost:5173
---

## ✨ Features

- **🛡️ Secure Authentication**: JWT-based login and signup with role-based access control (USER/ADMIN).
- **🎥 Movie Discovery**: Home page with search and genre filtering.
- **📅 Detailed Showtimes**: Grouped shows by theatre with real-time price display.
- **💺 Interactive Seat Selection**: Visual cinema hall layout with multi-seat selection.
- **🎫 Booking History**: Personalized dashboard to track confirmed and past ticket reservations.
- **⚙️ Admin Dashboard**: Full CRUD for movies, theatres, and showtimes.
- **✨ Premium UI**: Responsive design with glassmorphism effects and smooth transitions.

---

## 🛠️ Getting Started

### Prerequisites
- Java 17 or higher
- Node.js (v18+)
- MySQL Server

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd movie-reservation-system
   ```
2. Configure your MySQL credentials in `src/main/resources/application.properties`.
3. Run the application:
   ```bash
   ./mvnw.cmd spring-boot:run
   ```
*The backend will automatically seed sample data on first run!*

### 2. Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

---

## 🛣️ API Endpoints

| Endpoint | Method | Description | Access |
| :--- | :--- | :--- | :--- |
| `/auth/signup` | `POST` | Register a new user | Public |
| `/auth/login` | `POST` | Authenticate & get JWT | Public |
| `/movies` | `GET` | List all movies | User |
| `/shows/movie/{id}`| `GET` | Get shows for a movie | User |
| `/bookings/book` | `POST` | Book selected seats | User |
| `/admin/*` | `ANY` | Management APIs | Admin |

---

## 📁 Project Structure

```text
movie-reservation-system/
├── movie-reservation-system/   # Spring Boot Backend
│   ├── src/main/java          # Source code
│   └── pom.xml                # Backend dependencies
├── client/                     # React Frontend
│   ├── src/pages/             # UI Pages
│   ├── src/context/           # Auth State
│   └── vite.config.js         # Frontend config
└── README.md                   # Project documentation
```

---

## 🤝 Contributing
Feel free to fork this project and submit pull requests for any features or bug fixes!

## 📜 License
This project is licensed under the MIT License.
