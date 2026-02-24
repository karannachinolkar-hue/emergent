# Karan Nachinolkar - Product Designer Portfolio

A modern, responsive portfolio website showcasing product design work, projects, and professional experience.

## 🎨 Features

- **Responsive Design** - Fully responsive across desktop, tablet, and mobile devices
- **Modern UI/UX** - Clean, professional design with smooth animations
- **Project Showcase** - Filterable project gallery with detailed descriptions
- **Contact Form** - Interactive contact form with validation
- **Social Integration** - Direct links to LinkedIn and Instagram

## 🛠️ Tech Stack

### Frontend
- React 19
- React Router 7.5.1
- Tailwind CSS
- shadcn/ui components
- Lucide React icons

### Backend
- FastAPI (Python)
- MongoDB (Motor async driver)
- Python 3.x

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- Python 3.8+
- MongoDB (local or cloud instance)
- Yarn package manager

### Frontend Setup

```bash
cd frontend
yarn install
yarn start
```

The frontend will run on `http://localhost:3000`

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

The backend API will run on `http://localhost:8001`

## 🔧 Configuration

### Frontend Environment Variables

Create a `.env` file in the `frontend` directory:

```env
REACT_APP_BACKEND_URL=http://localhost:8001
WDS_SOCKET_PORT=443
ENABLE_HEALTH_CHECK=false
```

### Backend Environment Variables

Create a `.env` file in the `backend` directory:

```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=portfolio_database
CORS_ORIGINS=*
```

## 📁 Project Structure

```
portfolio/
├── frontend/           # React frontend application
│   ├── public/        # Static assets
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   │   ├── ui/     # shadcn/ui components
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/      # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Projects.jsx
│   │   │   └── Contact.jsx
│   │   ├── mock/       # Mock data
│   │   │   └── portfolioData.js
│   │   ├── App.js      # Main app component
│   │   └── index.js    # Entry point
│   ├── package.json
│   └── tailwind.config.js
│
├── backend/           # FastAPI backend
│   ├── server.py      # Main API server
│   ├── requirements.txt
│   └── .env
│
└── README.md
```

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)

1. Build the production bundle:
```bash
cd frontend
yarn build
```

2. Deploy the `build` folder to your hosting platform

### Backend Deployment

Deploy to platforms like:
- Railway
- Render
- Heroku
- DigitalOcean

### MongoDB

Use MongoDB Atlas for cloud database hosting

## 📝 Customization

### Update Personal Information

Edit `/frontend/src/mock/portfolioData.js` to update:
- Personal details (name, email, phone, location)
- Skills and expertise
- Projects and portfolio items
- Social media links

### Styling

- Tailwind configuration: `/frontend/tailwind.config.js`
- Custom styles: `/frontend/src/App.css` and `/frontend/src/index.css`

## 🎯 Key Pages

- **Home** - Hero section, featured projects, skills preview, stats
- **About** - Personal journey, education, highlights, full skills list
- **Projects** - Filterable project gallery with categories
- **Contact** - Contact form and information

## 📞 Contact

**Karan Nachinolkar**
- Email: PDNachinolkar@gmail.com
- Phone: +917722040066
- Location: Goa, India
- LinkedIn: [karan-nachinolkar-24113b121](https://www.linkedin.com/in/karan-nachinolkar-24113b121)
- Instagram: [@beown._adventure](https://www.instagram.com/beown._adventure)

## 📄 License

This project is personal portfolio of Karan Nachinolkar. All rights reserved.

## 🙏 Acknowledgments

- Built with React and FastAPI
- UI components from shadcn/ui
- Icons from Lucide React
- Styling with Tailwind CSS

---

**Made with ❤️ by Karan Nachinolkar**
