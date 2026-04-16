import React, { useState } from 'react';
import { Car, FilterType, SortType } from './types/car';
import CarList from './components/CarList';
import AddCarForm from './components/AddCarForm';
import FilterSortBar from './components/FilterSortBar';

const App: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([
    {
      id: '1',
      brand: 'Ford',
      model: 'Mustang',
      year: 1965,
      country: 'USA',
      isFavorite: false,
      createdAt: new Date(),
    },
    {
      id: '2',
      brand: 'Porsche',
      model: '911',
      year: 1973,
      country: 'Germany',
      isFavorite: true,
      createdAt: new Date(),
    },
    {
      id: '3',
      brand: 'Jaguar',
      model: 'E-Type',
      year: 1961,
      country: 'UK',
      isFavorite: false,
      createdAt: new Date(),
    },
  ]);

  const [filter, setFilter] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortType>('year');

  const addCar = (brand: string, model: string, year: number, country: string) => {
    const newCar: Car = {
      id: Date.now().toString(),
      brand,
      model,
      year,
      country,
      isFavorite: false,
      createdAt: new Date(),
    };
    setCars([newCar, ...cars]);
  };

  const deleteCar = (id: string) => {
    setCars(cars.filter(car => car.id !== id));
  };

  const toggleFavorite = (id: string) => {
    setCars(cars.map(car =>
      car.id === id ? { ...car, isFavorite: !car.isFavorite } : car
    ));
  };

  const editCar = (id: string, updatedData: Partial<Car>) => {
    setCars(cars.map(car =>
      car.id === id ? { ...car, ...updatedData } : car
    ));
  };

  const filteredCars = cars.filter(car => {
    if (filter === 'favorites') return car.isFavorite;
    return true;
  });

  const sortedCars = [...filteredCars].sort((a, b) => {
    if (sort === 'year') return a.year - b.year;
    if (sort === 'brand') return a.brand.localeCompare(b.brand);
    if (sort === 'model') return a.model.localeCompare(b.model);
    return 0;
  });

  return (
    <div className="min-vh-100" style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh'
    }}>
      <div className="container py-5">
        <div className="text-center mb-5">
          <h1 className="display-3 fw-bold text-white mb-2">
            🏎️ Vintage Car Collection
          </h1>
          <p className="text-white-50 fs-5">Classic & Unicorn Cars </p>
        </div>

        <AddCarForm onAddCar={addCar} />
        <FilterSortBar
          filter={filter}
          sort={sort}
          onFilterChange={setFilter}
          onSortChange={setSort}
        />
        <CarList
          cars={sortedCars}
          onDelete={deleteCar}
          onToggleFavorite={toggleFavorite}
          onEdit={editCar}
        />
      </div>
    </div>
  );
};

export default App;