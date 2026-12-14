import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';

const HomePage = lazy(() => import('../pages/HomePage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const ServicesPage = lazy(() => import('../pages/ServicesPage'));
const IndustriesPage = lazy(() => import('../pages/IndustriesPage'));
const SolutionsPage = lazy(() => import('../pages/SolutionsPage'));
const ProductsPage = lazy(() => import('../pages/ProductsPage'));
const ApproachPage = lazy(() => import('../pages/ApproachPage'));
const ProjectsPage = lazy(() => import('../pages/ProjectsPage'));
const InsightsPage = lazy(() => import('../pages/InsightsPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

export function AppRouter() {
  return (
    <MainLayout>
      <Suspense
        fallback={
          <div className="min-h-[60vh] flex items-center justify-center bg-dark-primary text-slate-400 font-mono text-sm">
            Loading...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/approach" element={<ApproachPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}

