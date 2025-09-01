import React, { useState } from 'react';
import api from '../../services/api';

const RatingForm = ({ store, currentRating, onClose, onRatingSubmitted }) => {
  const [rating, setRating] = useState(currentRating || 0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      setError('Please select a rating');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await api.post('/ratings', {
        store_id: store.id,
        rating: rating
      });

      alert(currentRating ? 'Rating updated successfully!' : 'Rating submitted successfully!');
      onRatingSubmitted();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to submit rating');
    } finally {
      setLoading(false);
    }
  };

  const renderInteractiveStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <button
          key={i}
          type="button"
          className="btn btn-link p-0 me-1"
          style={{ fontSize: '2rem', lineHeight: 1 }}
          onMouseEnter={() => setHoveredRating(i)}
          onMouseLeave={() => setHoveredRating(0)}
          onClick={() => setRating(i)}
        >
          <i className={`fas fa-star ${
            i <= (hoveredRating || rating) ? 'text-warning' : 'text-muted'
          }`}></i>
        </button>
      );
    }
    return stars;
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              {currentRating ? 'Update Rating' : 'Rate Store'}
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="text-center mb-4">
                <h6 className="mb-1">{store.name}</h6>
                <p className="text-muted small mb-0">{store.address}</p>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <div className="text-center mb-4">
                <p className="mb-2">How would you rate this store?</p>
                <div className="mb-3">
                  {renderInteractiveStars()}
                </div>
                <div className="text-muted">
                  {rating > 0 ? (
                    <span>
                      You selected: <strong>{rating} star{rating !== 1 ? 's' : ''}</strong>
                    </span>
                  ) : (
                    <span>Click on stars to rate</span>
                  )}
                </div>
              </div>

              {currentRating && (
                <div className="alert alert-info">
                  <small>
                    <strong>Current Rating:</strong> {currentRating} star{currentRating !== 1 ? 's' : ''}
                  </small>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading || rating === 0}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Submitting...
                  </>
                ) : (
                  currentRating ? 'Update Rating' : 'Submit Rating'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RatingForm;
