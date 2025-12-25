import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  MoreHorizontal,
  ChevronDown,
  ChevronRight,
  LogOut,
  User
} from 'lucide-react';
import { NavigationItem } from '../types';
import { cn } from '../utils/cn';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  items: NavigationItem[];
  onItemClick: (item: NavigationItem) => void;
}

const iconMap = {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  MoreHorizontal,
};

export const Sidebar: React.FC<SidebarProps> = ({ items, onItemClick }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(items.filter(item => item.isExpanded).map(item => item.id))
  );

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const renderIcon = (iconName?: string) => {
    if (!iconName || !iconMap[iconName as keyof typeof iconMap]) {
      return null;
    }
    const IconComponent = iconMap[iconName as keyof typeof iconMap];
    return <IconComponent className="w-5 h-5" />;
  };

  const renderMenuItem = (item: NavigationItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.has(item.id);
    const isActive = item.isActive;

    return (
      <div key={item.id}>
        <div
          className={cn(
            'sidebar-item',
            level === 0 ? 'font-medium' : 'sidebar-subitem',
            isActive && 'active'
          )}
          onClick={() => {
            if (hasChildren) {
              toggleExpanded(item.id);
            } else {
              onItemClick(item);
              onItemClick(item);
              if (item.id === 'dashboard') navigate('/');
              if (item.id === 'cut-stock') navigate('/stock/cut');
              if (item.id === 'cloth-stock') navigate('/stock/cloth');
            }
          }}
        >
          <div className="flex items-center gap-3 flex-1">
            {level === 0 && renderIcon(item.icon)}
            <span>{item.label}</span>
          </div>
          {hasChildren && (
            <div className="flex items-center">
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </div>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div className="ml-4 mt-1">
            {item.children!.map(child => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">TH</span>
          </div>
          <div>
            <h1 className="font-bold text-lg text-gray-900">T.H Garments</h1>
            <p className="text-xs text-gray-500">Management System</p>
          </div>
        </div>

        <nav className="space-y-1">
          {items.map(item => renderMenuItem(item))}
        </nav>
      </div>


    </div>
  );
};
