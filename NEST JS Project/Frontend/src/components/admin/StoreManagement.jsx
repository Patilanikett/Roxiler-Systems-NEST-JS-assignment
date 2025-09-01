import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import LoadingSpinner from '../common/LoadingSpinner';

const StoreManagement = () => {
  const [stores, setStores] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    owner_id: ''
  });
  const [errors, setErrors] = useState({});
  const [filters, setFilters] = useState({
    name: '',
    email: '',
    address: '',
    sortBy: 'name',
    sortOrder: 'ASC'
  });

  useEffect(() => {
    fetchStores();
    fetchStoreOwners();
  }, [filters]);

  const fetchStores = async () => {
    try {
      const response = await api.get('/stores', { params: filters });
      setStores(response.data);
    } catch (error) {
      console.error('Error fetching stores:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStoreOwners = async () => {
    try {
      const response = await api.get('/users', { 
        params: { role: 'store_owner' } 
      });
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching store owners:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    try {
      await api.post('/stores', formData);
      setShowModal(false);
      resetForm();
      fetchStores();
      alert('Store created successfully!');
    } catch (error) {
      setErrors({ 
        general: error.response?.data?.message || 'Failed to create store' 
      });
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      address: '',
      owner_id: ''
    });
    setErrors({});
  };

  const handleFilterChange = (e) => {
    setFilters(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSort = (field) => {
    setFilters(prev => ({
      ...prev,
      sortBy: field,
      sortOrder: prev.sortBy === field && prev.sortOrder === 'ASC' ? 'DESC' : 'ASC'
    }));
  };

  const renderStarRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star text-warning"></i>);
    }
    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt text-warning"></i>);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<i key={i} className="far fa-star text-warning"></i>);
    }
    
    return <span>{stars} ({rating.toFixed(1)})</span>;
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid p-4">
      <div className="row mb-4">
        <div className="col">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="h3 mb-1">Store Management</h1>
              <p className="text-muted">Manage platform stores</p>
            </div>
            <button 
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              <i className="fas fa-plus me-2"></i>
              Add Store
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Filter by store name"
                name="name"
                value={filters.name}
                onChange={handleFilterChange}
              />
            </div>
            <div className="col-md-4">
              <input
                type="email"
                className="form-control"
                placeholder="Filter by email"
                name="email"
                value={filters.email}
                onChange={handleFilterChange}
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Filter by address"
                name="address"
                value={filters.address}
                onChange={handleFilterChange}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stores Table */}
      <div className="card">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-dark">
              <tr>
                <th 
                  style={{ cursor: 'pointer' }} 
                  onClick={() => handleSort('name')}
                >
                  Store Name {filters.sortBy === 'name' && (
                    <i className={`fas fa-sort-${filters.sortOrder === 'ASC' ? 'up' : 'down'}`}></i>
                  )}
                </th>
                <th 
                  style={{ cursor: 'pointer' }} 
                  onClick={() => handleSort('email')}
                >
                  Email {filters.sortBy === 'email' && (
                    <i className={`fas fa-sort-${filters.sortOrder === 'ASC' ? 'up' : 'down'}`}></i>
                  )}
                </th>
                <th>Address</th>
                <th>Rating</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {stores.map(store => (
                <tr key={store.id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <i className="fas fa-store text-primary me-2"></i>
                      {store.name}
                    </div>
                  </td>
                  <td>{store.email}</td>
                  <td>{store.address.substring(0, 50)}...</td>
                  <td>
                    {store.average_rating > 0 
                      ? renderStarRating(parseFloat(store.average_rating))
                      : <span className="text-muted">No ratings yet</span>
                    }
                  </td>
                  <td>{new Date(store.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {stores.length === 0 && (
            <div className="text-center p-4">
              <i className="fas fa-store fa-3x text-muted mb-3"></i>
              <p className="text-muted">No stores found</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Store Modal */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add New Store</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => { setShowModal(false); resetForm(); }}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  {errors.general && (
                    <div className="alert alert-danger">{errors.general}</div>
                  )}
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Store Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Email *</label>
                      <input
                        type="email"
                        className="form-control"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Store Owner</label>
                    <select
                      className="form-select"
                      value={formData.owner_id}
                      onChange={(e) => setFormData(prev => ({ ...prev, owner_id: e.target.value }))}
                    >
                      <option value="">Select Store Owner (Optional)</option>
                      {users.map(user => (
                        <option key={user.id} value={user.id}>
                          {user.name} ({user.email})
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Address *</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={formData.address}
                      onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                      maxLength="400"
                      required
                    ></textarea>
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => { setShowModal(false); resetForm(); }}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Create Store
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoreManagement;
