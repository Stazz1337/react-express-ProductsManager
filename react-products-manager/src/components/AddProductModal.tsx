import React from 'react';
import type { Product } from '../types/product';
import ProductForm from './ProductForm';
import { useDeleteProductMutation } from '../app/api/productsApi';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  productToEdit: Product | null;
}

const AddProductModal: React.FC<AddProductModalProps> = ({ isOpen, onClose, productToEdit }) => {
  if (!isOpen) return null;

  const isEditing = !!productToEdit;
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  const handleDelete = async () => {
    if (!productToEdit || !window.confirm(`Вы уверены, что хотите удалить товар "${productToEdit.title}"?`)) {
      return;
    }
    try {
      await deleteProduct(productToEdit.id).unwrap();
      onClose();
    } catch (err) {
      alert('Ошибка при удалении товара.');
      console.error('Delete Error:', err);
    }
  };

  return (
    <div 
      style={{ 
        position: 'fixed', top: 0, left: 0, 
        width: '100%', height: '100%', 
        backgroundColor: 'rgba(0,0,0,0.6)', 
        display: 'flex', justifyContent: 'center', 
        alignItems: 'center', zIndex: 1000 
      }}
      onClick={onClose}
    >
      <div 
        style={{ 
          backgroundColor: 'white', padding: '30px', 
          borderRadius: '8px', maxWidth: '500px', 
          width: '90%', maxHeight: '90%', overflowY: 'auto',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 style={{ borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
          {isEditing ? 'Редактировать товар' : 'Добавить новый товар'}
        </h2>

        <ProductForm productToEdit={productToEdit} onSuccess={onClose} />
        
        {isEditing && (
          <button 
            onClick={handleDelete} 
            disabled={isDeleting}
            style={{ 
              backgroundColor: 'darkred', color: 'white', 
              marginTop: '20px', padding: '10px', width: '100%' 
            }}
          >
            {isDeleting ? 'Удаление...' : 'Удалить товар'}
          </button>
        )}

        <button 
          onClick={onClose} 
          style={{ 
            position: 'absolute', top: '10px', right: '10px', 
            background: 'none', border: 'none', fontSize: '1.2em', cursor: 'pointer' 
          }}
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default AddProductModal;