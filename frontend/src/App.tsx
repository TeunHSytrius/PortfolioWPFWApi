import type { ReactNode } from "react";
import { Routes, Route } from "react-router-dom";
import { useAuth } from "./context/useAuth";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Seo from "./components/Seo";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import BlogPage from "./pages/BlogPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import AboutPage from "./pages/AboutPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AccountPage from "./pages/AccountPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminProjectsPage from "./pages/AdminProjectsPage";
import AdminBlogpostsPage from "./pages/AdminBlogpostsPage";
import AdminUsersPage from "./pages/AdminUsersPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

interface AdminGuardProps {
  children: ReactNode;
}

function AdminGuard({ children }: AdminGuardProps) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <p role="status">Toegang controleren...</p>;
  }

  if (!user) {
    return <NotFoundPage />;
  }

  const canManageContent =
    user.roles.includes("Moderator") || user.roles.includes("Admin");

  if (!canManageContent) {
    return <NotFoundPage />;
  }

  return <>{children}</>;
}

interface AdminOnlyGuardProps {
  children: ReactNode;
}

function AdminOnlyGuard({ children }: AdminOnlyGuardProps) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <p role="status">Adminrechten controleren...</p>;
  }

  if (!user || !user.roles.includes("Admin")) {
    return <NotFoundPage />;
  }

  return <>{children}</>;
}

function App() {
  return (
    <div className="app">
      <Seo />

      <Header />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />

          <Route path="/blogposts" element={<BlogPage />} />
          <Route path="/blogposts/:id" element={<BlogDetailPage />} />

          <Route path="/about" element={<AboutPage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/account" element={<AccountPage />} />

          <Route
            path="/admin"
            element={
              <AdminGuard>
                <AdminDashboardPage />
              </AdminGuard>
            }
          />

          <Route
            path="/admin/projects"
            element={
              <AdminGuard>
                <AdminProjectsPage />
              </AdminGuard>
            }
          />

          <Route
            path="/admin/blogposts"
            element={
              <AdminGuard>
                <AdminBlogpostsPage />
              </AdminGuard>
            }
          />

          <Route
            path="/admin/users"
            element={
              <AdminOnlyGuard>
                <AdminUsersPage />
              </AdminOnlyGuard>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
