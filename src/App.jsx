
import { Routes, Route, Navigate } from 'react-router'
import './App.css'
import { AuthProvider } from './context/AuthProvider.jsx'
import { NavBar } from './components/NavBar.jsx'
import { PublicRoutes } from './router/PublicRoutes.jsx'
import { PrivateRoutes } from './router/PrivateRoutes.jsx'
import { HomePage } from './pages/public/HomePage.jsx'
import { DashboardPage } from './pages/private/DashboardPage.jsx'
import { ProfilePage } from './pages/private/ProfilePage.jsx'
import { LoginPage } from './pages/public/LoginPage.jsx'
import { FeaturesPage } from './pages/public/FeaturesPage.jsx'
import { ProductsPage } from './pages/public/ProductsPage.jsx'
import { ServicesPage } from './pages/public/ServicesPage.jsx'

const App = () => {
  return (
    <AuthProvider>
      <header>header</header>

      <NavBar />

      <main>
        <Routes>
          <Route path='/' element={<HomePage />}/>

          <Route path='features' element={<FeaturesPage />}>
            <Route index path='products' element={<ProductsPage />}/>
            <Route path='services' element={<ServicesPage />}/>
          </Route>

          <Route element={<PublicRoutes />}>
            <Route path='login' element={<LoginPage />} />
          </Route>

          <Route element={<PrivateRoutes requiredRole={'admin'}/>}>
            <Route path='dashboard' element={<DashboardPage />} />
            <Route path='profile' element={<ProfilePage />} />
          </Route>

          <Route path='/*' element={<Navigate to='/' />}/>
        </Routes>
      </main>

      <footer>footer</footer>
    </AuthProvider>
  )
}

export default App
