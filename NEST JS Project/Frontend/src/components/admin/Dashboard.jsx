import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import LoadingSpinner from '../common/LoadingSpinner';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/users/dashboard-stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid p-4">
      <div className="row mb-4">
        <div className="col">
          <h1 className="h3 mb-3">Admin Dashboard</h1>
          <p className="text-muted">Overview of platform statistics</p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card text-white bg-primary">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h4 className="card-title">{stats?.totalUsers || 0}</h4>
                  <p className="card-text">Total Users</p>
                </div>
                <div className="align-self-center">
                  <i className="fas fa-users fa-2x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-white bg-success">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h4 className="card-title">{stats?.totalStores || 0}</h4>
                  <p className="card-text">Total Stores</p>
                </div>
                <div className="align-self-center">
                  <i className="fas fa-store fa-2x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-white bg-warning">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h4 className="card-title">{stats?.totalRatings || 0}</h4>
                  <p className="card-text">Total Ratings</p>
                </div>
                <div className="align-self-center">
                  <i className="fas fa-star fa-2x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <a href="/admin/users" className="btn btn-outline-primary w-100">
                    <i className="fas fa-users me-2"></i>
                    Manage Users
                  </a>
                </div>
                <div className="col-md-6">
                  <a href="/admin/stores" className="btn btn-outline-success w-100">
                    <i className="fas fa-store me-2"></i>
                    Manage Stores
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
