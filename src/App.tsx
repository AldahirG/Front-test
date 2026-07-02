import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CargoDetails } from './pages/CargoDetails/CargoDetails';
import { CargoOrders } from './pages/CargoOrders/CargoOrders';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/orders" replace />} />
        <Route path="/orders" element={<CargoOrders />} />
        <Route path="/orders/:id" element={<CargoDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
