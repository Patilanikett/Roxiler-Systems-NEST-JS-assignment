import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import LoadingSpinner from '../common/LoadingSpinner';
import RatingForm from './RatingForm';

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStore, setSelectedStore] = useState(null);
  const [showRatingModal, setShowRatingModal] = useState(false);

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const userId = JSON.parse(localStorage.getItem('user')).id;
      const response = await api.get('/stores', { params: { userId } });
      setStores(response.data);
    } catch (error) {
      console.error('Error fetching stores:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      fetchStores();
      return;
    }

    try {
      setLoading(true);
      const response = await api.get('/stores/search', { 
        params: { search: searchTerm } 
      });
      setStores(response.data);
    } catch (error) {
      console.error('Error searching stores:', error);
    } finally {
      setLoading(false);
    }
  };

  const openRatingModal = (store) => {
    setSelectedStore(store);
    setShowRatingModal(true);
  };

  const handleRatingSubmitted = () => {
    setShowRatingModal(false);
    setSelectedStore(null);
    fetchStores(); // Refresh the store list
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
    
    return stars;
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid p-4">
      <div className="row mb-4">
        <div className="col">
          <h1 className="h3 mb-3">Browse Stores</h1>
          <p className="text-muted">Discover and rate stores on our platform</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="card mb-4">
        <div className="card-body">
          <form onSubmit={handleSearch}>
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search stores by name or address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="btn btn-primary" type="submit">
                <i className="fas fa-search"></i> Search
              </button>
              {searchTerm && (
                <button 
                  className="btn btn-outline-secondary" 
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    fetchStores();
                  }}
                >
                  <i className="fas fa-times"></i> Clear
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Store Grid */}
      <div className="row g-4">
        {stores.map(store => (
          <div key={store.id} className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h5 className="card-title">
                    <i className="fas fa-store text-primary me-2"></i>
                    {store.name}
                  </h5>
                  <div className="text-end">
                    <div className="mb-1">
                      {renderStarRating(parseFloat(store.average_rating || 0))}
                    </div>
                    <small className="text-muted">
                      {parseFloat(store.average_rating || 0).toFixed(1)} / 5.0
                    </small>
                  </div>
                </div>

                <div className="mb-3">
                  <p className="text-muted mb-1">
                    <i className="fas fa-envelope me-2"></i>
                    {store.email}
                  </p>
                  <p className="text-muted mb-0">
                    <i className="fas fa-map-marker-alt me-2"></i>
                    {store.address}
                  </p>
                </div>

                {/* User's Rating */}
                <div className="mb-3">
                  {store.user_rating ? (
                    <div className="alert alert-info py-2">
                      <small>
                        <strong>Your Rating:</strong> 
                        <span className="ms-2">
                          {Array.from({length: 5}, (_, i) => (
                            <i 
                              key={i} 
                              className={`fas fa-star ${i < store.user_rating ? 'text-warning' : 'text-muted'}`}
                            ></i>
                          ))}
                        </span>
                        <span className="ms-2">({store.user_rating}/5)</span>
                      </small>
                    </div>
                  ) : (
                    <div className="alert alert-light py-2">
                      <small className="text-muted">You haven't rated this store yet</small>
                    </div>
                  )}
                </div>

                <div className="d-grid">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => openRatingModal(store)}
                  >
                    <i className="fas fa-star me-2"></i>
                    {store.user_rating ? 'Update Rating' : 'Rate Store'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {stores.length === 0 && (
        <div className="text-center py-5">
          <i className="fas fa-store fa-4x text-muted mb-3"></i>
          <h4 className="text-muted">No stores found</h4>
          <p className="text-muted">
            {searchTerm ? 'Try searching with different keywords' : 'No stores are currently registered'}
          </p>
        </div>
      )}

      {/* Rating Modal */}
      {showRatingModal && selectedStore && (
        <RatingForm
          store={selectedStore}
          currentRating={selectedStore.user_rating}
          onClose={() => setShowRatingModal(false)}
          onRatingSubmitted={handleRatingSubmitted}
        />
      )}
    </div>
  );
};

export default StoreList;
