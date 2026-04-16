import React, { useState } from 'react';
import { Car } from '../types/car';

interface CarCardProps {
  car: Car;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onEdit: (id: string, updatedData: Partial<Car>) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, onDelete, onToggleFavorite, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editBrand, setEditBrand] = useState(car.brand);
  const [editModel, setEditModel] = useState(car.model);
  const [editYear, setEditYear] = useState(car.year);
  const [editCountry, setEditCountry] = useState(car.country);

  const handleSaveEdit = () => {
    onEdit(car.id, {
      brand: editBrand,
      model: editModel,
      year: editYear,
      country: editCountry,
    });
    setIsEditing(false);
  };

  const getCountryFlag = (country: string) => {
    const flags: { [key: string]: string } = {
      'USA': '🇺🇸',
      'Germany': '🇩🇪',
      'UK': '🇬🇧',
      'Italy': '🇮🇹',
      'Japan': '🇯🇵',
    };
    return flags[country] || '🏁';
  };

  return (
    <div className="card h-100 border-0 shadow-lg animate__animated animate__fadeInUp" style={{
      borderRadius: '20px',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'pointer',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-8px)';
      e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
    }}>
      <div className="card-body p-4">
        {!isEditing ? (
          <>
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div>
                <span className="display-4 me-2">{getCountryFlag(car.country)}</span>
                <span className="badge bg-warning text-dark ms-2">
                  {car.year}
                </span>
              </div>
              <button
                onClick={() => onToggleFavorite(car.id)}
                className="btn btn-link text-decoration-none fs-2 p-0"
                style={{ color: car.isFavorite ? '#ff4757' : '#ddd' }}
              >
                {car.isFavorite ? '❤️' : '🤍'}
              </button>
            </div>
            
            <h3 className="card-title fw-bold mb-1">{car.brand}</h3>
            <h5 className="text-muted mb-3">{car.model}</h5>
            
            <div className="mb-3">
              <span className="badge bg-secondary me-2">🏭 {car.country}</span>
              <span className="badge bg-info">⭐ Unicorn</span>
            </div>

            <div className="d-flex gap-2 mt-3">
              <button
                onClick={() => setIsEditing(true)}
                className="btn btn-outline-primary flex-grow-1"
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => {
                  if (window.confirm('Delete this car from collection?')) {
                    onDelete(car.id);
                  }
                }}
                className="btn btn-outline-danger"
              >
                🗑️ Delete
              </button>
            </div>
          </>
        ) : (
          <div className="animate__animated animate__fadeIn">
            <h5 className="mb-3">Edit Car Details</h5>
            <input
              type="text"
              className="form-control mb-2"
              value={editBrand}
              onChange={(e) => setEditBrand(e.target.value)}
              placeholder="Brand"
            />
            <input
              type="text"
              className="form-control mb-2"
              value={editModel}
              onChange={(e) => setEditModel(e.target.value)}
              placeholder="Model"
            />
            <input
              type="number"
              className="form-control mb-2"
              value={editYear}
              onChange={(e) => setEditYear(Number(e.target.value))}
              placeholder="Year"
            />
            <select
              className="form-select mb-3"
              value={editCountry}
              onChange={(e) => setEditCountry(e.target.value)}
            >
              <option value="USA">USA 🇺🇸</option>
              <option value="Germany">Germany 🇩🇪</option>
              <option value="UK">UK 🇬🇧</option>
              <option value="Italy">Italy 🇮🇹</option>
              <option value="Japan">Japan 🇯🇵</option>
            </select>
            <div className="d-flex gap-2">
              <button onClick={handleSaveEdit} className="btn btn-success flex-grow-1">
                💾 Save
              </button>
              <button onClick={() => setIsEditing(false)} className="btn btn-secondary">
                ❌ Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarCard;