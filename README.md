<<<<<<< HEAD
# 🌍 GlobeTrotter - Personalized Travel Planning

A comprehensive travel planning application with AI-powered itinerary generation, budget tracking, and destination discovery.

## ✨ Features

### 🎯 Core Functionality
- **AI-Powered Itinerary Generation** - Create personalized travel plans based on preferences
- **Trip Management** - Plan, organize, and track multiple trips
- **Budget Tracking** - Monitor expenses across different categories
- **Destination Discovery** - Search cities and activities with detailed information
- **Responsive Design** - Beautiful UI that works on all devices

### 🚀 Key Pages
1. **Dashboard** - Overview of trips, stats, and quick actions
2. **Trip Creation** - Plan new trips with dates, destinations, and preferences
3. **Itinerary Builder** - AI-generated and customizable day-by-day plans
4. **Budget Management** - Track expenses and manage budgets
5. **City & Activity Search** - Discover destinations and things to do
6. **Trip Calendar** - Visual timeline view of your adventures
7. **Profile Management** - User settings and preferences

### 🎨 Design Features
- **Travel Theme** - Blue/green/white color scheme
- **Smooth Animations** - Framer Motion powered interactions
- **Modern UI** - Tailwind CSS with custom components
- **Responsive Layout** - Mobile-first design approach

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Express Validator** - Input validation

### Frontend
- **React 18** - UI library
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **React Hook Form** - Form management
- **Axios** - HTTP client

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd globetrotter
```

2. **Install dependencies**
```bash
npm run install-all
```

3. **Environment Setup**
Create a `.env` file in the server directory:
```env
PORT=5000
JWT_SECRET=your-secret-key-here
MONGODB_URI=mongodb://localhost:27017/taksh_travel
```

4. **Start MongoDB**
Make sure MongoDB is running on your system:
```bash
# On Windows
mongod

# On macOS/Linux
sudo systemctl start mongod
```

5. **Run the application**
```bash
# Development mode (both frontend and backend)
npm run dev

# Or run separately:
npm run server    # Backend only
npm run client    # Frontend only
```

6. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## 📁 Project Structure

```
globetrotter/
├── server/                 # Backend application
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── middleware/        # Authentication & validation
│   ├── services/          # Business logic (AI itinerary)
│   └── index.js           # Server entry point
├── client/                # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── contexts/      # React contexts
│   │   └── App.js         # Main application
│   ├── public/            # Static assets
│   └── package.json       # Frontend dependencies
└── package.json           # Root package.json
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Trips
- `GET /api/trips` - Get user's trips
- `POST /api/trips` - Create new trip
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip

### Itineraries
- `POST /api/itinerary/generate` - Generate AI itinerary
- `GET /api/itinerary/:tripId` - Get trip itinerary
- `PUT /api/itinerary/:tripId` - Update itinerary

### Search
- `GET /api/search/cities` - Search cities
- `GET /api/search/activities` - Search activities
- `GET /api/search/popular-cities` - Get popular cities

### Budget
- `GET /api/budget/:tripId` - Get trip budget
- `POST /api/budget/:tripId` - Create/update budget
- `POST /api/budget/:tripId/expenses` - Add expense

### Sharing
- `GET /api/share/:tripId` - Public trip view
- `GET /api/share/:tripId/social` - Social media data

## 🤖 AI Itinerary Generation

The application includes an intelligent itinerary generator that creates personalized travel plans based on:

- **Trip Details**: Name, dates, destinations
- **Travel Style**: Adventure, leisure, cultural, business, family
- **Budget**: Total budget and per-person allocation
- **Group Size**: Number of travelers
- **Preferences**: Activity types and duration

The AI service generates realistic, budget-friendly activities and creates day-by-day schedules optimized for your travel style.

## 🎨 Customization

### Colors & Themes
The application uses a custom Tailwind CSS configuration with travel-themed colors:
- Primary: Blue shades
- Travel: Green shades  
- Ocean: Blue-green shades

### Components
Reusable UI components with consistent styling:
- Buttons, cards, forms, badges
- Responsive grid layouts
- Smooth animations and transitions

## 📱 Responsive Design

- **Mobile First** - Optimized for mobile devices
- **Tablet Friendly** - Responsive layouts for medium screens
- **Desktop Optimized** - Full-featured experience on large screens
- **Touch Friendly** - Optimized for touch interactions

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - bcrypt encryption
- **Input Validation** - Server-side validation
- **CORS Protection** - Cross-origin request handling
- **Helmet Security** - Security headers

## 🚀 Deployment

### Backend Deployment
1. Set environment variables
2. Build and deploy to your preferred hosting service
3. Ensure MongoDB connection is configured

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy the `build` folder to your hosting service
3. Configure API endpoint URLs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Contact the development team

## 🎯 Roadmap

- [ ] Real-time collaboration on trips
- [ ] Integration with travel APIs (flights, hotels)
- [ ] Mobile app development
- [ ] Advanced AI features
- [ ] Social features and trip sharing
- [ ] Offline support
- [ ] Multi-language support

---

**Happy Traveling! ✈️🌍**

Built with ❤️ by the GlobeTrotter Team
=======
# Travel
>>>>>>> 1f3148d67e2c55c9238aa8aa24643aa34f7961d1
