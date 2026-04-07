
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Contexts globaux
import { AuthProvider } from './contexts/AuthContext'
import { CartProvider } from './contexts/CartContext'

// Protection des routes admin
import { AdminRoute } from './middleware/AdminRoute'

// Composants communs
import Navbar from './components/common/Navbar'
// import Footer from './components/common/Footer'

// Pages du projet
import Home from './pages/client/Home'
import Products from './pages/client/Products'
import Cart from './pages/client/Cart'
import Login from './pages/auth/Login'
import AdminDashboard from './pages/admin/Dashboard'

function App() {

  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          
          {/* Barre de navigation affichée AUTOMATIQUEMENT sur toutes les pages */}
          <Navbar />

          {/* Contenu principal */}
          <main style={{ minHeight: '75vh' }}>
            <Routes>

              {/* ✅ Routes publiques - accessible par tout le monde */}
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />

              {/* 🔒 Routes PROTEGEES - accessible seulement aux administrateurs */}
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminDashboard />} />
              </Route>

              {/* Page 404 par défaut */}
              <Route path="*" element={
                <div style={{ padding: '5rem', textAlign: 'center' }}>
                  <h2>❌ Page non trouvée</h2>
                </div>
              } />

            </Routes>
          </main>

          {/* Pied de page automatique */}
          <Footer />

        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App