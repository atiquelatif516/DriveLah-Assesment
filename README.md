# Drivelah Device Management System

A modern, responsive web application for managing vehicle subscription plans and devices. Built with React, Vite, and Tailwind CSS, featuring a complete multi-step workflow for subscription selection and device management.

## 🚀 Features

- **Multi-Step Workflow**: Subscription plan selection → Device management → Easy access
- **Responsive Design**: Seamlessly adapts between desktop (1536px, 1920px+) and mobile layouts
- **Subscription Management**: Choose from three subscription plans with add-ons
- **Device Management**: Add and manage multiple device types (Primary GPS, Secondary GPS, Drive mate Go, Lockbox)
- **Local Storage Persistence**: All data (subscription & devices) stored in browser's local storage
- **Modern UI/UX**: Clean, intuitive interface with smooth transitions and custom typography (MuseoSansRounded)
- **Image Upload**: Upload device images with preview and validation
- **Toggle Controls**: Easy toggle for "Bringing your own device" option
- **Card Payment UI**: Integrated card details input with auto-formatting
- **State Management**: Efficient React Context API implementation with step completion tracking
- **Code Quality**: ESLint and Prettier configured for consistent code

## 🛠️ Tech Stack

- **Framework**: React 19.2
- **Build Tool**: Vite 7.2.4
- **Styling**: Tailwind CSS 3.4 with custom breakpoints
- **State Management**: React Context API
- **Code Quality**: ESLint 9 + Prettier 3
- **Icons**: Custom SVG components
- **Fonts**: MuseoSansRounded (300, 500, 700, 900 weights)

## 📋 Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

## 🚀 Getting Started

### Installation

1. Clone the repository:

```bash
cd drivelah-assessment
```

2. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

### Code Quality

Run ESLint:

```bash
npm run lint
```

Fix ESLint issues automatically:

```bash
npm run lint:fix
```

Format code with Prettier:

```bash
npm run format
```

## 📁 Project Structure

```
drivelah-assessment/
├── public/
│   ├── Logo.png              # Drivelah logo
│   ├── person.jpg            # User avatar
│   └── fonts/                # MuseoSansRounded font files
├── src/
│   ├── assets/
│   │   └── icons/            # SVG icon components
│   │       └── index.jsx     # Exported icons (CheckIcon, MenuIcon, etc.)
│   ├── components/           # React components
│   │   ├── Header.jsx        # Top navigation bar
│   │   ├── Sidebar.jsx       # Left sidebar with step navigation
│   │   ├── Layout.jsx        # Main layout wrapper
│   │   ├── Subscription.jsx  # Subscription plan selection
│   │   ├── DeviceCard.jsx    # Individual device card
│   │   ├── DeviceManagement.jsx  # Device management page
│   │   ├── EasyAccess.jsx    # Easy access page
│   │   ├── Toggle.jsx        # Custom toggle component
│   │   └── Logo.jsx          # Logo component
│   ├── context/              # React Context for state management
│   │   └── DeviceContext.jsx # Global state (subscription, devices, steps)
│   ├── utils/                # Utility functions
│   │   └── validation.js     # Image and data validation
│   ├── App.jsx               # Main application entry (clean)
│   ├── main.jsx              # React DOM entry point
│   └── index.css             # Global styles with Tailwind
├── index.html
├── package.json
├── tailwind.config.js        # Custom colors, fonts, breakpoints
├── postcss.config.js
├── eslint.config.js
├── .prettierrc
└── README.md
```

## 🎯 Key Features Explained

### Subscription Management

- Three subscription plans: "Just mates" (Free), "Good mates" ($10/month), "Best mates" ($30/month)
- Each plan includes specific features with custom icons
- Add-ons available:
  - BYO secondary GPS ($5/month)
  - Between trip insurance (Coming soon)
- Card details input with:
  - Auto-formatting (spaces after every 4 digits)
  - Auto-focus between fields (Card number → MM/YY → CVC)
  - Custom placeholder styling

### Device Management

- Manage up to 4 different device types:
  - Primary GPS
  - Secondary GPS
  - Drive mate Go
  - Lockbox
- Each device card supports:
  - Device type display (read-only)
  - Serial number input (when bringing own device)
  - Image upload with preview (when bringing own device)
  - Toggle for "Bringing your own device" option

### Multi-Step Navigation

- Progressive workflow: Subscription → Device → Easy Access
- Sidebar navigation with:
  - Completed steps marked with checkboxes
  - Active step highlighted with vertical blue line
  - Incomplete steps shown in gray
- Sticky "Next" button at bottom
- Step completion tracking persists in state

### Local Storage

- All data automatically saved to browser's local storage:
  - Subscription plan selection
  - Add-ons preferences
  - Device configurations
  - Uploaded images (as object URLs)
- Data persists across page reloads
- Implements proper error handling for storage operations

### Responsive Design

- Mobile-first approach with specific breakpoints:
  - Mobile: < 1024px
  - Desktop: 1024px - 1536px
  - Large Desktop: 1536px - 1920px
  - Extra Large: 1920px+
- Mobile features:
  - Hamburger menu
  - Dropdown step selector
  - Optimized card layouts
  - Touch-friendly interactive elements
- Desktop features:
  - Fixed sidebar navigation
  - White card containers
  - Optimized spacing and typography

### State Management

- Centralized state using React Context API
- Clean separation of concerns
- Efficient re-rendering with proper memoization

## 🎨 Design Considerations

- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation support
- **Performance**: Lazy loading, optimized re-renders, efficient image handling
- **UX**: Intuitive interactions, clear visual feedback, error handling
- **Code Quality**: Clean, maintainable, well-documented code

## 🔧 Configuration

### Tailwind CSS

Custom configuration in `tailwind.config.js`:

**Colors:**
- Primary: `#1CB5B4` (teal)
- Primary Text: `#026786` (darker for better contrast)
- Primary Selected: `#00A3AD` (for active sidebar items)
- Custom gray scale

**Typography:**
- Font family: MuseoSansRounded with weights 300, 500, 700, 900
- Custom line-height and letter-spacing for specific elements
- Responsive font sizes for different breakpoints

**Breakpoints:**
- `3xl: 1920px` (custom breakpoint for extra-large screens)

### ESLint

Configured with:

- React plugin
- React Hooks plugin
- React Refresh plugin
- Prettier compatibility

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

This is an assessment project. For any questions or issues, please contact the repository owner.

## 📄 License

This project is created as part of an assessment and is for evaluation purposes only.

## 👨‍💻 Development Notes

### Image Upload

- Validates file type (images only)
- Max file size: 5MB
- Creates local URLs for preview
- Proper cleanup of object URLs

### Local Storage Schema

```javascript
// Subscription data
{
  selectedPlan: 'just-mates' | 'good-mates' | 'best-mates',
  addOns: {
    byoSecondaryGPS: boolean,
    betweenTripInsurance: boolean
  }
}

// Device data
{
  devices: [
    {
      id: number,
      deviceType: string,
      serialNumber: string,
      bringingOwnDevice: boolean,
      imageUrl: string | null,
      imageName: string | null,
    },
  ];
}

// Completed steps (tracked in memory, not persisted)
Set(['location', 'about', 'features', 'rules', 'pricing', 'promotion', 'pictures', 'insurance'])
```

## 🎓 Learning Outcomes

This project demonstrates:

- Modern React development practices (React 19)
- State management with Context API and step tracking
- Responsive design with multiple breakpoints
- Local storage for data persistence
- Component composition and clean architecture
- Custom font integration (MuseoSansRounded)
- Form handling with auto-formatting
- Image upload with validation
- Clean code principles and refactoring
- Code quality tools integration (ESLint, Prettier)
- Professional UI/UX implementation from Figma designs

## 🌐 Live Demo

**GitHub Repository**: [https://github.com/atiquelatif516/DriveLah-Assesment](https://github.com/atiquelatif516/DriveLah-Assesment)

**Live Demo**: Coming soon on Netlify

---

Built with ❤️ for Drivelah Assessment by [Atique Latif](https://github.com/atiquelatif516)
