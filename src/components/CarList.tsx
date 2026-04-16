import React from 'react';
import { Car } from '../types/car';
import CarCard from './CarCard';
import EmptyState from './EmptyState';

interface CarListProps {
  cars: Car[];
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onEdit: (id: string, updatedData: Partial<Car>) => void;
}

const CarList: React.FC<CarListProps> = ({ cars, onDelete, onToggleFavorite, onEdit }) => {
  if (cars.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="row g-4">
      {cars.map((car) => (
        <div key={car.id} className="col-md-6 col-lg-4">
          <CarCard
            car={car}
            onDelete={onDelete}
            onToggleFavorite={onToggleFavorite}
            onEdit={onEdit}
          />
        </div>
      ))}
    </div>
  );
};

export default CarList;