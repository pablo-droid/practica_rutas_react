
import { Routes, Route, Navigate } from 'react-router'
import './App.css'
import { HomePage } from './pages/public/HomePage.jsx'
import { DashboardPage } from './pages/private/DashboardPage.jsx'
import { ProfilePage } from './pages/private/ProfilePage.jsx'
import { LoginPage } from './pages/public/LoginPage.jsx'
import { FeaturesPage } from './pages/public/FeaturesPage.jsx'
import { ProductsPage } from './pages/public/ProductsPage.jsx'
import { ServicesPage } from './pages/public/ServicesPage.jsx'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<HomePage />}/>
      <Route path='login' element={<LoginPage />} />

      <Route path='features' element={<FeaturesPage />}>
        <Route path='products' element={<ProductsPage />}/>
        <Route path='services' element={<ServicesPage />}/>
      </Route>

      <Route path='dashboard' element={<DashboardPage />} />
      <Route path='profile' element={<ProfilePage />} />

      <Route path='/*' element={<Navigate to='/' />}/>
    </Routes>
  )
}

export default App
