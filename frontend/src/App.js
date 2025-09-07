import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Campaigns from './pages/Campaigns';
import CampaignDetails from './pages/CampaignDetails';
import CampaignEdit from './pages/CampaignEdit';
import CampaignAnalytics from './pages/CampaignAnalytics';
import CampaignNew from './pages/CampaignNew';
import Customers from './pages/Customers';
import CustomerDetails from './pages/CustomerDetails';
import CustomerEdit from './pages/CustomerEdit';
import CustomerNew from './pages/CustomerNew';
import Segments from './pages/Segments';
import SegmentNew from './pages/SegmentNew';
import SegmentEdit from './pages/SegmentEdit';
import SegmentPreview from './pages/SegmentPreview';
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route path="/dashboard/campaigns" element={
          <ProtectedRoute>
            <DashboardLayout>
              <Campaigns />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        <Route
          path="/dashboard/campaigns/:id"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <CampaignDetails />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/campaigns/:id/edit"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <CampaignEdit />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/campaigns/:id/analytics"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <CampaignAnalytics />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route path="/dashboard/campaigns/new" element={
          <ProtectedRoute>
            <DashboardLayout>
              <CampaignNew />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        <Route path="/dashboard/customers" element={
          <ProtectedRoute>
            <DashboardLayout>
              <Customers />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        <Route
          path="/dashboard/customers/:id"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <CustomerDetails />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route path="/dashboard/customers/:id/edit" element={
          <ProtectedRoute>
            <DashboardLayout>
              <CustomerEdit />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        <Route
          path="/dashboard/customers/new"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <CustomerNew />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/segments"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Segments />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route path="/dashboard/segments/:id" element={<div>Segment Details</div>} />
        <Route
          path="/dashboard/segments/:id/edit"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <SegmentEdit />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/segments/:id/preview"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <SegmentPreview />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/segments/new"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <SegmentNew />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<LandingPage />} />
      </Routes>
    </Router>
  );
}

export default App;
