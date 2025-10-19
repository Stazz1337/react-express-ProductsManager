import React from 'react';
import type { SortField, SortDirection } from '../types/product';

interface ProductSortProps {
  sortField: SortField;
  sortDirection: SortDirection;
  onSortChange: (field: SortField, direction: SortDirection) => void;
}

const ProductSort: React.FC<ProductSortProps> = ({
  sortField,
  sortDirection,
  onSortChange,
}) => {
  const toggleDirection = () => {
    onSortChange(sortField, sortDirection === 'asc' ? 'desc' : 'asc');
  };

  const handleFieldChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSortChange(e.target.value as SortField, sortDirection);
  };

  return (
    <div style={{ margin: '20px 0', display: 'flex', gap: '10px' }}>
      <label>
        Сортировать по:
        <select value={sortField} onChange={handleFieldChange}>
          <option value="price">Цена</option>
          <option value="rate">Рейтинг</option>
        </select>
      </label>
      <button onClick={toggleDirection}>
        {sortDirection === 'asc' ? '⬆️ (Возрастание)' : '⬇️ (Убывание)'}
      </button>
    </div>
  );
};

export default ProductSort;