import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import NewsPage from './pages/NewsPage'
import NewsArticlePage from './pages/NewsArticlePage'
import LoansPage from './pages/LoansPage'
import ScholarshipsPage from './pages/ScholarshipsPage'
import AdminLogin from './admin/AdminLogin'
import AdminDashboard from './admin/AdminDashboard'
import AdminNews from './admin/AdminNews'
import AdminLoans from './admin/AdminLoans'
import AdminScholarships from './admin/AdminScholarships'
import AdminSEO from './admin/AdminSEO'
import AdminAds from './admin/AdminAds'
import AdminSettings from './admin/AdminSettings'
import AdminLayout from './admin/AdminLayout'
import ProtectedRoute from './admin/ProtectedRoute'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="news" element={<NewsPage />} />
        <Route path="news/:slug" element={<NewsArticlePage />} />
        <Route path="loans" element={<LoansPage />} />
        <Route path="scholarships" element={<ScholarshipsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Admin Routes — hidden path */}
      {/* Admin Login - always accessible */}
      <Route path="/np-admin-x7k" element={<AdminLogin />} />

      {/* Admin Protected Routes */}
      <Route
        path="/np-admin-x7k/dashboard"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="news" element={<AdminNews />} />
        <Route path="loans" element={<AdminLoans />} />
        <Route path="scholarships" element={<AdminScholarships />} />
        <Route path="seo" element={<AdminSEO />} />
        <Route path="ads" element={<AdminAds />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  );
}
