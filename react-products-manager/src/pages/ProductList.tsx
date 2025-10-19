import React, { useState, useMemo } from 'react';
import { useGetProductsQuery } from '../app/api/productsApi';
import type { Product, SortField, SortDirection } from '../types/product';
import { sortProducts } from '../utils/sorting';
import ProductSort from '../components/ProductSort';
import AddProductModal from '../components/AddProductModal';

const ProductList: React.FC = () => {
  const { data: products = [], isLoading, isError } = useGetProductsQuery();
  
  const [sortField, setSortField] = useState<SortField>('price');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);


  const handleSortChange = (field: SortField, direction: SortDirection) => {
    setSortField(field);
    setSortDirection(direction);
  };


  const sortedProducts = useMemo(() => {
    return sortProducts(products, sortField, sortDirection);
  }, [products, sortField, sortDirection]);


  const handleOpenModal = (product: Product | null = null) => {
    setSelectedProduct(product); 
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null); 
  };

  if (isLoading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Загрузка товаров...</div>;
  }
  
  if (isError) {
    return <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>
        Произошла ошибка при загрузке данных. Проверьте консоль и подключение к API.
    </div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Менеджер Товаров</h1>
      
      <button 
        onClick={() => handleOpenModal(null)}
        style={{ padding: '10px 20px', marginBottom: '20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        ➕ Добавить товар
      </button>

      <ProductSort 
        sortField={sortField} 
        sortDirection={sortDirection} 
        onSortChange={handleSortChange} 
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {sortedProducts.map((product) => (
          <div 
            key={product.id} 
            style={{ 
              border: '1px solid #ccc', 
              padding: '15px', 
              cursor: 'pointer', 
              borderRadius: '8px',
              transition: 'box-shadow 0.3s'
            }}
            onClick={() => handleOpenModal(product)} 
          >
            <img 
              src={product.image} 
              alt={product.title} 
              style={{ width: '100%', height: '150px', objectFit: 'contain', marginBottom: '10px' }} 
            />
            <h3 style={{ fontSize: '1.1em', margin: '0 0 5px 0' }}>{product.title}</h3>
            <p style={{ margin: '0 0 5px 0' }}>
                <strong>Цена: ${product.price?.toFixed(2) || 'N/A'}</strong>
            </p>
            <p style={{ margin: '0 0 5px 0', fontSize: '0.9em' }}>
                Категория: {product.category}
            </p>
            <p style={{ margin: '0', fontSize: '0.9em' }}>
                Рейтинг: {product.rating?.rate?.toFixed(1) || 'N/A'} ({product.rating?.count || 0})
            </p>
          </div>
        ))}
      </div>
      
      <AddProductModal 
          isOpen={isModalOpen} 
          onClose={handleCloseModal}
          productToEdit={selectedProduct} 
      />
    </div>
  );
};

export default ProductList;