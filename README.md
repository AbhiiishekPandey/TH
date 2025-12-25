# TH. Garments Dashboard

A modern, responsive garment management dashboard built with React, TypeScript, and Tailwind CSS. This application provides a comprehensive interface for managing garment production, stock, orders, and staff.

## Features

- **Modern UI/UX**: Clean, professional design with smooth animations and hover effects
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Real-time Dashboard**: Overview of cutting, processing, fabrication, finished goods, and orders
- **Interactive Navigation**: Expandable sidebar with nested menu items
- **Status Tracking**: Visual indicators for different production stages
- **TypeScript**: Full type safety and better development experience
- **Tailwind CSS**: Utility-first CSS framework for rapid styling

## Dashboard Sections

### 1. Cloth Cutting
- Track cutting jobs with size and quantity breakdowns
- View process and queue management
- Real-time status updates

### 2. Processing
- Monitor production progress
- Issue tracking and resolution
- Staff assignment management

### 3. Fabrication
- Fabricator assignment and tracking
- Delivery status monitoring
- Issue and delivery management

### 4. Finished Goods
- Inventory management
- Size and quantity tracking
- Customer-specific collections

### 5. Orders
- Order tracking and management
- Delivery date monitoring
- Customer information display

## Technology Stack

- **React 18**: Latest React with hooks and modern patterns
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful, customizable icons
- **Vite**: Fast build tool and development server

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd th-garments-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This will create an optimized production build in the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── dashboard/          # Dashboard-specific components
│   │   ├── CuttingCard.tsx
│   │   ├── ProcessingCard.tsx
│   │   ├── FabricationCard.tsx
│   │   ├── FinishedGoodsCard.tsx
│   │   └── OrdersCard.tsx
│   ├── Sidebar.tsx         # Navigation sidebar
│   ├── Header.tsx          # Top header bar
│   └── Dashboard.tsx       # Main dashboard layout
├── data/
│   └── mockData.ts         # Sample data for demonstration
├── types/
│   └── index.ts           # TypeScript type definitions
├── utils/
│   └── cn.ts              # Utility functions
├── App.tsx                # Main application component
├── index.tsx              # Application entry point
└── index.css              # Global styles and Tailwind imports
```

## Customization

### Adding New Dashboard Cards

1. Create a new component in `src/components/dashboard/`
2. Define the component props interface
3. Add the component to the main Dashboard layout
4. Update the mock data if needed

### Styling

The application uses Tailwind CSS for styling. You can customize:

- Colors in `tailwind.config.js`
- Component styles in `src/index.css`
- Individual component styles using Tailwind classes

### Data Management

Currently, the application uses mock data. To integrate with a real backend:

1. Replace mock data calls with API calls
2. Add state management (Redux, Zustand, or React Query)
3. Implement error handling and loading states

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository or contact the development team.

---

**TH. Garments Dashboard** - Professional garment management made simple and beautiful.
