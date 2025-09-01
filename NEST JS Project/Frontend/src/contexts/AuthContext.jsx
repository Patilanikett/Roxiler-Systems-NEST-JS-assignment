import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import LoadingSpinner from '../common/LoadingSpinner';

const StoreDashboard = () => {
  const [ratings, setRatings] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStoreData();
  }, []);

  const fetchStoreData = async () => {
    try {
      const [ratingsResponse, averageResponse] = await Promise.all([
        api.get('/ratings/store-ratings'),
        api.get('/ratings/store-average')
      ]);

      setRatings(ratingsResponse.data);
      setAverageRating(averageResponse.data.averageRating);
    } catch (error) {
      console.error('Error fetching store data:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStarRating = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <i 
          key={i} 
          className={`fas fa-star ${i <= rating ? 'text-warning' : 'text-muted'}`}
        ></i>
      );
    }
    return stars;
  };

  const getRatingDistribution = () => {
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    ratings.forEach(rating => {
      distribution[rating.rating]++;
    });
    return distribution;
  };

  if (loading) return <LoadingSpinner />;

  const ratingDistribution = getRatingDistribution();
  const totalRatings = ratings.length;

  return (
    <div className="container-fluid p-4">
      <div className="row mb-4">
        <div className="col">
          <h1 className="h3 mb-1">Store Dashboard</h1>
          <p className="text-muted">Your store performance and customer ratings</p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card text-white bg-primary">
            <div className="card-body text-center">
              <i className="fas fa-star fa-2x mb-2"></i>
              <h3 className="mb-1">{averageRating.toFixed(1)}</h3>
              <p className="mb-0">Average Rating</p>
              <div className="mt-2">
                {renderStarRating(Math.round(averageRating))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-white bg-success">
            <div className="card-body text-center">
              <i className="fas fa-users fa-2x mb-2"></i>
              <h3 className="mb-1">{totalRatings}</h3>
              <p className="mb-0">Total Ratings</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-white bg-info">
            <div className="card-body text-center">
              <i className="fas fa-thumbs-up fa-2x mb-2"></i>
              <h3 className="mb-1">
                {totalRatings > 0 ? Math.round((ratingDistribution[4] + ratingDistribution[5]) / totalRatings * 100) : 0}%
              </h3>
              <p className="mb-0">Positive Ratings</p>
              <small>(4-5 stars)</small>
            </div>
          </div>
        </div>
      </div>

      {/* Rating Distribution */}
      {totalRatings > 0 && (
        <div className="row mb-4">
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Rating Distribution</h5>
              </div>
              <div className="card-body">
                {[5, 4, 3, 2, 1].map(star => (
                  <div key={star} className="d-flex align-items-center mb-2">
                    <div className="me-3" style={{ minWidth: '80px' }}>
                      {star} {renderStarRating(star).slice(0, star)}
                    </div>
                    <div className="progress flex-grow-1 me-3" style={{ height: '20px' }}>
                      <div 
                        className="progress-bar bg-warning" 
                        style={{ 
                          width: `${totalRatings > 0 ? (ratingDistribution[star] / totalRatings * 100) : 0}%` 
                        }}
                      ></div>
                    </div>
                    <span className="text-muted" style={{ minWidth: '40px' }}>
                      {ratingDistribution[star]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Quick Stats</h5>
              </div>
              <div className="card-body">
                <div className="row text-center">
                  <div className="col-6 mb-3">
                    <div className="border-end">
                      <h4 className="text-success mb-1">{ratingDistribution[5]}</h4>
                      <small className="text-muted">5-Star Reviews</small>
                    </div>
                  </div>
                  <div className="col-6 mb-3">
                    <h4 className="text-warning mb-1">{ratingDistribution[4]}</h4>
                    <small className="text-muted">4-Star Reviews</small>
                  </div>
                  <div className="col-6">
                    <div className="border-end">
                      <h4 className="text-info mb-1">{ratingDistribution[3]}</h4>
                      <small className="text-muted">3-Star Reviews</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <h4 className="text-danger mb-1">{ratingDistribution[2] + ratingDistribution[1]}</h4>
                    <small className="text-muted">Low Ratings</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Ratings */}
      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Customer Ratings</h5>
        </div>
        <div className="card-body">
          {totalRatings > 0 ? (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Customer</th>
                    <th>Email</th>
                    <th>Rating</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {ratings.map(rating => (
                    <tr key={rating.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-2" 
                               style={{ width: '32px', height: '32px' }}>
                            <span className="text-white small fw-bold">
                              {rating.user_name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          {rating.user_name}
                        </div>
                      </td>
                      <td className="text-muted">{rating.user_email}</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <span className="me-2">{renderStarRating(rating.rating)}</span>
                          <span className="badge bg-primary">{rating.rating}</span>
                        </div>
                      </td>
                      <td className="text-muted">
                        {new Date(rating.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-4">
              <i className="fas fa-star fa-3x text-muted mb-3"></i>
              <h5 className="text-muted">No ratings yet</h5>
              <p className="text-muted mb-0">Your store hasn't received any ratings from customers yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoreDashboard;
