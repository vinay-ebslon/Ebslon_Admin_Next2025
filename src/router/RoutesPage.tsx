// src/RoutesPage.jsx
import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "./Layout";
import Dashboard from "../pages/Dashboard/Dashboard";
import Login from "../pages/Login/Login";
import ProtectedRoute from "./ProtectedRoute";
import Clienttestimonial from "../pages/client-testimonial/AddClienttestimonial";
import ViewTestimonial from "../pages/client-testimonial/ViewTestimonial";
import Add from "../pages/Blog/Add";
import View from "../pages/Blog/View";
import Team from "../pages/Team/Add";
import Category from "../pages/Blog/Category";
import Addcategory from "../pages/Blog/Addcategory";

export default function RoutesPage() {
  // isAuthenticated is no longer needed if ProtectedRoute is removed
  // const isAuthenticated = true;

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/client-testimonial" element={<Clienttestimonial />} />
        <Route path="/view-testimonial" element={<ViewTestimonial />} />
        <Route path="/blog/add" element={<Add />} />
        <Route path="/blog/add/:id" element={<Add />} />
        <Route path="/blog/view" element={<View />} />
        <Route path="/team/add" element={<Team />} />
        <Route path="/blog/category/list" element={<Category />} />
        <Route path="/blog/addcategory" element={<Addcategory />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
