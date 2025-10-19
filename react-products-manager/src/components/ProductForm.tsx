import React, { useState, useEffect } from 'react';
import type { Product, ProductForm as ProductFormType } from '../types/product';
import { 
  useAddProductMutation, 
  useUpdateProductMutation, 
  useGetCategoriesQuery 
} from '../app/api/productsApi';

interface ProductFormProps {
  productToEdit?: Product | null;
  onSuccess: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ productToEdit, onSuccess }) => {
  const isEditing = !!productToEdit;

  const { data: categories = [], isLoading: isLoadingCategories } = useGetCategoriesQuery();

  const [addProduct, { isLoading: isAdding }] = useAddProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();

  const initialFormState: ProductFormType = {
    title: productToEdit?.title || '',
    price: productToEdit?.price || null,
    description: productToEdit?.description || '',
    image: productToEdit?.image || 'https://i.pravatar.cc', 
    category: productToEdit?.category || (categories.length > 0 ? categories[0] : ''),
  };

  const [formData, setFormData] = useState<ProductFormType>(initialFormState);
  const [error, setError] = useState('');

  useEffect(() => {
    setFormData(initialFormState);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productToEdit]);
  
  useEffect(() => {
    if (!isEditing && categories.length > 0 && !formData.category) {
      setFormData(prev => ({ ...prev, category: categories[0] }));
    }
  }, [categories, formData.category, isEditing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value,
    }));
  };

  const validate = (): boolean => {
    if (!formData.title.trim() || !formData.price || !formData.category) {
      setError('Поля "Название", "Цена" и "Категория" обязательны.');
      return false;
    }
    if (formData.price <= 0) {
      setError('Цена должна быть положительным числом.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (isEditing && productToEdit) {
        await updateProduct({ id: productToEdit.id, ...formData }).unwrap();
      } else {
        await addProduct(formData).unwrap();
      }
      onSuccess(); 
    } catch (err) {
      setError(`Ошибка ${isEditing ? 'обновления' : 'добавления'} товара.`);
      console.error('API Error:', err);
    }
  };
  
  const isLoading = isAdding || isUpdating || isLoadingCategories;

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {error && <p style={{ color: 'red', margin: 0 }}>{error}</p>}
      <label>
        Название:
        <input type="text" name="title" value={formData.title} onChange={handleChange} required disabled={isLoading} />
      </label>
      <label>
        Цена ($):
        <input type="number" name="price" value={formData.price || ''} onChange={handleChange} required min="0.01" step="0.01" disabled={isLoading} />
      </label>
      <label>
        Категория:
        {isLoadingCategories ? (
          <input type="text" value="Загрузка категорий..." disabled />
        ) : (
          <select name="category" value={formData.category} onChange={handleChange} required disabled={isLoading}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        )}
      </label>
      <label>
        Описание:
        <textarea name="description" value={formData.description} onChange={handleChange} disabled={isLoading} />
      </label>
      <label>
        URL Изображения:
        <input type="url" name="image" value={formData.image} onChange={handleChange} disabled={isLoading} />
      </label>

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Сохранение...' : isEditing ? 'Сохранить изменения' : 'Добавить товар'}
      </button>
    </form>
  );
};

export default ProductForm;