import React from 'react';
// Assuming these are located in the components directory
// FIX: Using full filenames to ensure the imports resolve correctly in this environment.
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import LeftPanel from '../components/LeftPanel.jsx';

/**
 * DashboardLayout Component (src/pages/DashboardLayout.jsx)
 * * Provides the consistent structure (Navbar, Sidebar, Footer) 
 * for all pages nested within the dashboard or main application routes.
 * * @param {object} props - Contains child components to render in the main content area.
 */
const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      
      {/* 1. Header Navigation */}
      <Navbar />

      {/* 2. Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar (e.g., Dashboard Menu, Categories, Filters) */}
          <div className="lg:col-span-1">
            {/* The LeftPanel will receive a 'type' prop to render a specific menu (e.g., "dashboard" or "product-filter") */}
            <LeftPanel contextType="dashboard-menu" />
          </div>

          {/* Main Content (Where nested routes/pages are rendered) */}
          <div className="lg:col-span-3">
            {children}
          </div>

        </div>

      </main>

      {/* 3. Footer */}
      <Footer />
      
    </div>
  );
};

export default DashboardLayout;
