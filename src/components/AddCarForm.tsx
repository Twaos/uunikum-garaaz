import React, { useState } from 'react';

interface AddCarFormProps {
  onAddCar: (brand: string, model: string, year: number, country: string) => void;
}

const AddCarForm: React.FC<AddCarFormProps> = ({ onAddCar }) => {
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [country, setCountry] = useState('USA');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (brand.trim() && model.trim() && year) {
      onAddCar(brand, model, parseInt(year), country);
      setBrand('');
      setModel('');
      setYear('');
      setCountry('USA');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSubmit(e);
    }
  };

  return (
    <div className="card shadow-lg mb-4 border-0" style={{ borderRadius: '20px', background: 'rgba(255,255,255,0.95)' }}>
      <div className="card-body p-4">
        <h3 className="card-title mb-3">➕ Add New Vintage Car</h3>
        <form onSubmit={handleSubmit} onKeyPress={handleKeyPress}>
          <div className="row g-3">
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Brand *"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                required
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Model *"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                required
              />
            </div>
            <div className="col-md-2">
              <input
                type="number"
                className="form-control"
                placeholder="Year *"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                required
              />
            </div>
            <div className="col-md-2">
              <select
                className="form-select"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              >
                <option value="USA">USA 🇺🇸</option>
                <option value="Germany">Germany 🇩🇪</option>
                <option value="UK">UK 🇬🇧</option>
                <option value="Italy">Italy 🇮🇹</option>
                <option value="Japan">Japan 🇯🇵</option>
              </select>
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100">
                🚗 Add Car
              </button>
            </div>
          </div>
        </form>
        <small className="text-muted mt-2 d-block">💡 Tip: Press Enter to add car quickly</small>
      </div>
    </div>
  );
};

export default AddCarForm;