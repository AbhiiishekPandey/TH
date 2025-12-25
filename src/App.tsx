import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { navigationItems } from './data/mockData';
import { NavigationItem } from './types';
import { Routes, Route } from 'react-router-dom';
import { CuttingProcessPage } from './pages/CuttingProcessPage';
import { CuttingQueuePage } from './pages/CuttingQueuePage';
import { ProcessingPage } from './pages/ProcessingPage';
import { CuttingQueueAddPage } from './pages/CuttingQueueAddPage';
import { FabricationPage } from './pages/FabricationPage';
import { CutStockPage } from './pages/CutStockPage';
import { ClothStockPage } from './pages/ClothStockPage';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import PrivateRoute from './components/PrivateRoute';

function AuthenticatedLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNavigation, setActiveNavigation] = useState<NavigationItem[]>(navigationItems);

  const handleMenuClick = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleAddClick = () => {
    // Handle add new item functionality
    console.log('Add new item clicked');
  };

  const handleNavigationClick = (item: NavigationItem) => {
    // Update active navigation item
    const updatedNavigation = activeNavigation.map(navItem => ({
      ...navItem,
      isActive: navItem.id === item.id,
      children: navItem.children?.map(child => ({
        ...child,
        isActive: child.id === item.id,
        children: child.children?.map(subChild => ({
          ...subChild,
          isActive: subChild.id === item.id
        }))
      }))
    }));
    setActiveNavigation(updatedNavigation);
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'block' : 'hidden'} lg:block`}>
        <Sidebar
          items={activeNavigation}
          onItemClick={handleNavigationClick}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header
          onMenuClick={handleMenuClick}
          onAddClick={handleAddClick}
        />

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/cutting/process/:id" element={<CuttingProcessPage />} />
            <Route path="/cutting/queue" element={<CuttingQueuePage />} />
            <Route path="/cutting/queue/add" element={<CuttingQueueAddPage />} />
            <Route path="/processing/:id" element={<ProcessingPage />} />
            <Route path="/fabrication" element={<FabricationPage />} />
            <Route path="/stock/cut" element={<CutStockPage />} />
            <Route path="/stock/cloth" element={<ClothStockPage />} />
          </Routes>
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Protected Routes */}
        <Route path="/*" element={
          <PrivateRoute>
            <AuthenticatedLayout />
          </PrivateRoute>
        } />
      </Routes>
    </AuthProvider>
  );
}

export default App;
