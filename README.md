# 📝 Full Stack Registration Form Application

A complete **Full Stack Registration Form Application** built using **React.js, Node.js, Express.js, MongoDB, and Cloudinary**.

This project demonstrates a real-world registration workflow where users can submit their personal details along with a profile image. The image is uploaded securely using **Cloudinary**, while user information and the image URL are stored in **MongoDB**.

The application follows a proper frontend-backend architecture with REST API communication between React and Express.

---

# 🚀 Project Overview

This application allows users to register by providing:

- Full Name
- Email Address
- Password
- Phone Number
- Profile Image

The system consists of:

- React.js frontend for creating the registration interface
- Express.js backend for handling APIs
- MongoDB database for storing user details
- Cloudinary for image storage and management

---

# ✨ Features

## 👤 User Registration

Users can register by submitting:

- Name
- Email
- Password
- Phone Number
- Profile Image

---

## 🖼️ Image Upload System

The application provides complete image upload functionality.

The workflow:

```
User selects image
        |
        ↓
React Form collects data
        |
        ↓
Axios sends multipart/form-data request
        |
        ↓
Express Backend receives request
        |
        ↓
Multer processes image
        |
        ↓
Image uploaded to Cloudinary
        |
        ↓
Image URL stored in MongoDB
```

---

## 🔗 Full Stack Integration

Frontend and backend communicate using REST APIs.

Application flow:

```
React Frontend
        |
        |
        | Axios API Request
        |
        ↓
Express Backend
        |
        |
        ↓
MongoDB Database
        |
        |
        ↓
Response Sent Back
        |
        ↓
Frontend Updates UI
```

---

# 🛠️ Technologies Used

## Frontend

| Technology | Purpose |
|------------|---------|
| React.js | Building user interface |
| Vite | React development environment |
| Axios | API communication |
| JavaScript | Application logic |
| CSS | Styling |

---

## Backend

| Technology | Purpose |
|------------|---------|
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| Multer | File upload handling |
| Cloudinary | Image storage |
| dotenv | Environment variable management |
| CORS | Frontend-backend communication |

---

# 📂 Project Structure

```
Form
│
├── frontend
│   │
│   ├── src
│   │   │
│   │   ├── components
│   │   │
│   │   ├── App.jsx
│   │   │
│   │   └── main.jsx
│   │
│   ├── public
│   │
│   ├── package.json
│   │
│   └── vite.config.js
│
│
├── backend
│   │
│   ├── models
│   │   └── User.js
│   │
│   ├── routes
│   │   └── userRoutes.js
│   │
│   ├── config
│   │
│   ├── app.js
│   │
│   ├── package.json
│   │
│   └── .env
│
│
├── screenshots
│
└── README.md
```

---

# ⚙️ Installation and Setup

Follow these steps to run the project locally.

---

# Step 1: Clone Repository

```bash
git clone https://github.com/sinhaaditi354/Form.git
```

Navigate into the project:

```bash
cd Form
```

---

# Backend Setup

Move into backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

---

## Create Environment Variables

Create a `.env` file inside the backend folder:

```
backend/.env
```

Add:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name

CLOUDINARY_API_KEY=your_cloudinary_api_key

CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

---

## Start Backend Server

Run:

```bash
npm run dev
```

Backend will start at:

```
http://localhost:5000
```

---

# Frontend Setup

Open another terminal.

Navigate to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start React application:

```bash
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

# 🔌 API Documentation

## Register User API

### Endpoint

```
POST /api/users/register
```

---

## Request Type

```
multipart/form-data
```

---

## Request Fields

| Field | Type | Description |
|------|------|-------------|
| name | String | User name |
| email | String | User email |
| password | String | User password |
| phone | String | Contact number |
| image | File | Profile image |

---

## Example Response

```json
{
    "message": "User registered successfully",
    "user": {
        "name": "Aditi",
        "email": "example@gmail.com",
        "phone": "9876543210",
        "imageUrl": "cloudinary-image-url"
    }
}
```

---

# 🗄️ Database Structure

## User Model

MongoDB stores:

| Field | Type |
|------|------|
| name | String |
| email | String |
| password | String |
| phone | String |
| imageUrl | String |
| createdAt | Date |
| updatedAt | Date |

---

# ☁️ Cloudinary Integration

Cloudinary is used for storing uploaded profile images.

Instead of storing images directly inside MongoDB, the application:

1. Uploads the image to Cloudinary
2. Receives the hosted image URL
3. Stores only the URL inside MongoDB

Advantages:

- Faster image loading
- Reduced database size
- Secure cloud storage
- Easy image management

Workflow:

```
Image Upload
      |
      ↓
Multer File Handling
      |
      ↓
Cloudinary Storage
      |
      ↓
Image URL Generated
      |
      ↓
URL Stored in MongoDB
```

---

# 🖼️ Screenshots

## Registration Form

Add screenshot:

<img width="518" height="807" alt="image" src="https://github.com/user-attachments/assets/25e0889f-e786-4d33-b310-ebb73b279c4e" />

<img width="567" height="187" alt="image" src="https://github.com/user-attachments/assets/ef51c0d3-0ea0-4cee-b0f6-1dda0fa3b41d" />



## Image Upload Preview

Add screenshot:

<img width="522" height="412" alt="image" src="https://github.com/user-attachments/assets/839a0ccd-dfe4-4f07-8a58-8cefa8947309" />

## MongoDB Database


<img width="966" height="365" alt="image" src="https://github.com/user-attachments/assets/5af2b6fa-15e2-419e-9312-a9e22a811a72" />



# 🔄 Application Workflow

```
                USER

                 |

                 ↓

        React Registration Form

                 |

                 ↓

          Axios API Request

                 |

                 ↓

          Express Backend

                 |

        ---------------------

        |                   |

   User Details        Image File

        |                   |

        |                Multer

        |                   |

        |              Cloudinary

        |                   |

        ---------------------

                 |

                 ↓

          MongoDB Database

                 |

                 ↓

        Success Response

                 |

                 ↓

            Frontend UI
```

---

# 🔐 Security Practices

Implemented security practices:

- Sensitive credentials stored in `.env`
- MongoDB credentials protected
- Cloudinary API keys hidden
- Environment variables excluded from GitHub
- Proper backend request handling
- Secure database communication

---

# 🚧 Future Enhancements

Future improvements:

- User Login System
- JWT Authentication
- Password Encryption using bcrypt
- User Profile Dashboard
- Update Profile Feature
- Delete Profile Feature
- Email Verification
- Role-based authentication
- Deployment using cloud platforms

---

# 📚 Learning Outcomes

Through this project, I learned:

✅ React.js component development  
✅ REST API creation  
✅ Frontend-backend integration  
✅ MongoDB database handling  
✅ File upload implementation  
✅ Cloudinary integration  
✅ Environment variable management  
✅ Full-stack application architecture  

---

# 👩‍💻 Author

## Aditi Sinha

B.Tech Computer Science Engineering

---

# ⭐ Support

If you found this project useful, consider giving this repository a ⭐ on GitHub.

---

# 📜 License

This project is created for educational and development purposes.
