import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { store } from './store/store';
import type { RootState } from './store/store';

// Layouts
import AppShell from './components/layout/AppShell';
import WebsiteLayout from './features/website/WebsiteLayout';

// Auth
import LoginPage from './features/auth/LoginPage';

// Dashboards
import ChairmanDashboard from './features/dashboard/ChairmanDashboard';
import StudentDashboard from './features/dashboard/StudentDashboard';
import FacultyDashboard from './features/dashboard/FacultyDashboard';

// Website Pages
import HomePage from './features/website/HomePage';
import AboutPage from './features/website/AboutPage';
import ContactPage from './features/website/ContactPage';
import DepartmentsPage from './features/website/DepartmentsPage';
import AdmissionsPage from './features/website/AdmissionsPage';
import FacultyPage from './features/website/FacultyPage';
import EventsPage from './features/website/EventsPage';
import EventCategoryPage from './features/website/EventCategoryPage';
import ResultPage from './features/website/ResultPage';
import GalleryPage from './features/website/GalleryPage';
import FacilitiesPage from './features/website/FacilitiesPage';
import AlumniPage from './features/website/AlumniPage';
import ChairmansMessagePage from './features/website/ChairmansMessagePage';
import CoFoundersMessagePage from './features/website/CoFoundersMessagePage';
import BoardMemberPage from './features/website/BoardMemberPage';
import TeachingStaffPage from './features/website/TeachingStaffPage';

// AI
import AiPanel from './features/ai/AiPanel';

// Admin Management
import ManageFaculty from './features/dashboard/ManageFaculty';
import ManageResults from './features/dashboard/ManageResults';
import ManageTestimonials from './features/dashboard/ManageTestimonials';
import ManageManagement from './features/dashboard/ManageManagement';
import ManageEvents from './features/dashboard/ManageEvents';
import ManageBatchResults from './features/dashboard/ManageBatchResults';
import ManageAbout from './features/dashboard/admin/ManageAbout';
import ManageMessage from './features/dashboard/admin/ManageMessage';
import ManageHero from './features/dashboard/ManageHero';
import ManageCourses from './features/dashboard/ManageCourses';
import ManageFacilities from './features/dashboard/ManageFacilities';
import WebsiteCms from './features/dashboard/WebsiteCms';

// UI
import { ToastContainer } from './components/ui/Toast';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function DashboardRouter() {
  const { user } = useSelector((state: RootState) => state.auth);
  switch (user?.role) {
    case 'chairman':
    case 'super_admin':
    case 'principal':
      return <ChairmanDashboard />;
    case 'faculty':
    case 'hod':
      return <FacultyDashboard />;
    case 'student':
      return <StudentDashboard />;
    default:
      return <StudentDashboard />;
  }
}

function AppRoutes() {
  return (
    <Routes>
      {/* ═══ Public College Website ═══ */}
      <Route element={<WebsiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/department" element={<DepartmentsPage />} />
        <Route path="/admissions" element={<AdmissionsPage />} />
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:category" element={<EventCategoryPage />} />
        <Route path="/results/:examType" element={<ResultPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/alumni" element={<AlumniPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/chairmans-message" element={<ChairmansMessagePage />} />
        <Route path="/cofounders-message" element={<CoFoundersMessagePage />} />
        <Route path="/board/:id" element={<BoardMemberPage />} />
        <Route path="/teaching-staff" element={<TeachingStaffPage />} />
      </Route>

      {/* ═══ Authentication ═══ */}
      <Route path="/login" element={<LoginPage />} />

      {/* ═══ Protected Dashboard ═══ */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardRouter />} />
        <Route path="chairman" element={<ChairmanDashboard />} />
        <Route path="student" element={<StudentDashboard />} />
        <Route path="faculty" element={<FacultyDashboard />} />
        {/* Admin Management (Chairman/Admin only) */}
        <Route path="faculty-mgmt" element={<ManageFaculty />} />
        <Route path="results-mgmt" element={<ManageResults />} />
        <Route path="testimonials-mgmt" element={<ManageTestimonials />} />
        <Route path="management-mgmt" element={<ManageManagement />} />
        <Route path="events-mgmt" element={<ManageEvents />} />
        <Route path="about-mgmt" element={<ManageAbout />} />
        <Route path="chairman-msg" element={<ManageMessage designation="Chairman" />} />
        <Route path="cofounder-msg" element={<ManageMessage designation="Co-Founder" />} />
        <Route path="batch-results" element={<ManageBatchResults />} />
        <Route path="hero-mgmt" element={<ManageHero />} />
        <Route path="courses-mgmt" element={<ManageCourses />} />
        <Route path="facilities-mgmt" element={<ManageFacilities />} />
        <Route path="faculty-mgmt" element={<ManageFaculty />} />
        <Route path="cms" element={<WebsiteCms />} />
        {/* Phase 2+ routes — placeholder redirects */}
        <Route path="*" element={<DashboardRouter />} />
      </Route>

      {/* ═══ Fallback ═══ */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AppRoutes />
          <AiPanel />
          <ToastContainer />
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
}
