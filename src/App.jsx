/*
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { InventoryProvider } from './store/InventoryContext';
import AdminInventory from './pages/AdminInventory';
import AdminInventoryCreate from './pages/AdminInventoryCreate';
import AdminInventoryEdit from './pages/AdminInventoryEdit';
import AdminInventoryDetails from './pages/AdminInventoryDetails';

export default function App() {
  return (
    <InventoryProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<Navigate to="/admin" />} />
            <Route path="/admin" element={<AdminInventory />} />
            <Route path="/admin/create" element={<AdminInventoryCreate />} />
            <Route path="/admin/edit/:id" element={<AdminInventoryEdit />} />
            <Route path="/admin/details/:id" element={<AdminInventoryDetails />} />
          </Routes>
        </div>
      </BrowserRouter>
    </InventoryProvider>
  );
}
*/
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { InventoryProvider } from './store/InventoryContext';

// Твої старі робочі імпорти (БЕЗ фігурних дужок!)
import AdminInventory from './pages/AdminInventory';
import AdminInventoryCreate from './pages/AdminInventoryCreate';
import AdminInventoryEdit from './pages/AdminInventoryEdit';
import AdminInventoryDetails from './pages/AdminInventoryDetails';

// Нові імпорти для Лаби 8 (З фігурними дужками)
import { Gallery } from './pages/Gallery';
import { Favorites } from './pages/Favorites';

export default function App() {
  return (
    <InventoryProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50 flex flex-col">

          {/* Навігаційна панель, яка буде видима на всіх сторінках */}
          <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16 items-center">
                <div className="flex items-center gap-8">
                  <span className="font-bold text-xl text-gray-900 tracking-tight">📦 Склад</span>
                  <div className="flex gap-4">
                    <Link to="/" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors py-2 px-3 rounded-lg hover:bg-gray-50">Галерея</Link>
                    <Link to="/favorites" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors py-2 px-3 rounded-lg hover:bg-gray-50">Улюблені ❤️</Link>
                    <Link to="/admin" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors py-2 px-3 rounded-lg hover:bg-gray-50">Адмін 🛠️</Link>
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {/* Головний контент сторінок */}
          <main className="flex-grow">
            <Routes>
              {/* Користувацька частина (Лабораторна 8) */}
              {/* Тепер на головній сторінці "/" відкривається красива галерея */}
              <Route path="/" element={<Gallery />} />
              <Route path="/favorites" element={<Favorites />} />

              {/* Твої старі адмінські маршрути (повністю збережені) */}
              <Route path="/admin" element={<AdminInventory />} />
              <Route path="/admin/create" element={<AdminInventoryCreate />} />
              <Route path="/admin/edit/:id" element={<AdminInventoryEdit />} />
              <Route path="/admin/details/:id" element={<AdminInventoryDetails />} />
            </Routes>
          </main>

        </div>
      </BrowserRouter>
    </InventoryProvider>
  );
}