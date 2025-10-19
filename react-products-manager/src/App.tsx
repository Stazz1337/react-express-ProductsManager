import { Route, Routes } from 'react-router-dom';
import ProductList from './pages/ProductList';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<ProductList />} />
      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
};

export default App;