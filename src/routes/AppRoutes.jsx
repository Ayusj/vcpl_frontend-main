import React, { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import Layouts from "../layout/Layouts";
import LeadTracker from "../pages/leades/LeadTracker";

const Dashboard = lazy(() => import("../pages/Dashboard"));
const Login = lazy(() => import("../pages/login/Login"));
const SalesPerformance = lazy(() => import("../pages/SalesPerformance"));
const SalesDatabase = lazy(() => import("../pages/leades/SalesDatabase"));
const Users = lazy(() => import("../pages/users/Users"));
const ChangePassword = lazy(() => import("../pages/login/ChangePassword"));

const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route
          path="/dashboard" element={
            <Suspense fallback={<div>loading</div>}>
              <Layouts>
                <Dashboard />
              </Layouts>
            </Suspense>}
        />
        <Route
          path="/sales-performance" element={
            <Suspense fallback={<div>loading</div>}>
              <Layouts>
                <SalesPerformance />
              </Layouts>
            </Suspense>}
        />
        <Route
          path="/sales-database" element={
            <Suspense fallback={<div>loading</div>}>
              <Layouts>
                <SalesDatabase />
              </Layouts>
            </Suspense>}
        />
        <Route
          path="/leads" element={
            <Suspense fallback={<div>loading</div>}>
              <Layouts>
                <LeadTracker />
              </Layouts>
            </Suspense>}
        />
        <Route
          path="/users" element={
            <Suspense fallback={<div>loading</div>}>
              <Layouts>
                <Users />
              </Layouts>
            </Suspense>}
        />
        <Route
          path="/change-password" element={
            <Suspense fallback={<div>loading</div>}>
              <Layouts>
                <ChangePassword />
              </Layouts>
            </Suspense>}
        />
        <Route
          path="/*" element={
            <Suspense fallback={<div>loading</div>}>
              <Layouts>
                <Dashboard />
              </Layouts>
            </Suspense>}
        />
        <Route
          path="/login" element={
            <Suspense fallback={<div>loading</div>}>
                <Login />
            </Suspense>}
        />
      </Routes>
    </div>
  );
};

export default AppRoutes;
