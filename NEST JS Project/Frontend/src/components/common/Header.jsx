import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleBadge = (role) => {
    const badges = {
      admin: 'bg-danger',
      user: 'bg-primary',
      store_owner: 'bg-success'
    };
    return badges[role] || 'bg-secondary';
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <span className="navbar-brand">
          <i className="fas fa-store me-2"></i>
          Store Rating Platform
        </span>
        
        {user && (
          <div className="navbar-nav ms-auto">
            <div className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" role="button" 
                 data-bs-toggle="dropdown" aria-expanded="false">
                <i className="fas fa-user me-1"></i>
                {user.name}
                <span className={`badge ${getRoleBadge(user.role)} ms-2`}>
                  {user.role.replace('_', ' ')}
                </span>
              </a>
              <ul className="dropdown-menu">
                <li>
                  <button className="dropdown-item" onClick={() => navigate('/change-password')}>
                    <i className="fas fa-key me-2"></i>Change Password
                  </button>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button className="dropdown-item" onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt me-2"></i>Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;
