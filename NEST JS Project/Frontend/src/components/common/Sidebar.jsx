import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const getMenuItems = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { path: '/admin/dashboard', icon: 'fas fa-tachometer-alt', label: 'Dashboard' },
          { path: '/admin/users', icon: 'fas fa-users', label: 'User Management' },
          { path: '/admin/stores', icon: 'fas fa-store', label: 'Store Management' }
        ];
      case 'user':
        return [
          { path: '/user/stores', icon: 'fas fa-store', label: 'Browse Stores' },
          { path: '/user/my-ratings', icon: 'fas fa-star', label: 'My Ratings' }
        ];
      case 'store_owner':
        return [
          { path: '/store/dashboard', icon: 'fas fa-tachometer-alt', label: 'Dashboard' },
          { path: '/store/ratings', icon: 'fas fa-star', label: 'Store Ratings' }
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="bg-light border-end" style={{ minHeight: 'calc(100vh - 56px)', width: '250px' }}>
      <div className="list-group list-group-flush">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`list-group-item list-group-item-action ${
              location.pathname === item.path ? 'active' : ''
            }`}
          >
            <i className={`${item.icon} me-2`}></i>
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
