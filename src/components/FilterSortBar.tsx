import React from 'react';
import { FilterType, SortType } from '../types/car';

interface FilterSortBarProps {
  filter: FilterType;
  sort: SortType;
  onFilterChange: (filter: FilterType) => void;
  onSortChange: (sort: SortType) => void;
}

const FilterSortBar: React.FC<FilterSortBarProps> = ({
  filter,
  sort,
  onFilterChange,
  onSortChange,
}) => {
  return (
    <div className="card shadow-sm mb-4 border-0" style={{ borderRadius: '15px' }}>
      <div className="card-body p-3">
        <div className="row align-items-center">
          <div className="col-md-6 mb-2 mb-md-0">
            <div className="d-flex gap-2">
              <span className="fw-bold me-2">Filter:</span>
              <div className="btn-group" role="group">
                <button
                  className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => onFilterChange('all')}
                >
                  All Cars 🚗
                </button>
                <button
                  className={`btn btn-sm ${filter === 'favorites' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => onFilterChange('favorites')}
                >
                  Favorites ❤️
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="d-flex gap-2 align-items-center">
              <span className="fw-bold me-2">Sort by:</span>
              <select
                className="form-select form-select-sm w-auto"
                value={sort}
                onChange={(e) => onSortChange(e.target.value as SortType)}
              >
                <option value="year">Year 📅</option>
                <option value="brand">Brand 🏭</option>
                <option value="model">Model 🚘</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSortBar;