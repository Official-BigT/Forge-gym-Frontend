import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./contexts/AppContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Plans from "./pages/Plans";
import Classes from "./pages/Classes";
import Trainers from "./pages/Trainers";
import Contact from "./pages/Contact";
import Payment from "./pages/Payment";
import QRScanner from "./pages/QRScanner";
import Dashboard from "./pages/Dashboard";
import DashboardQR from "./pages/DashboardQR";
import DashboardHistory from "./pages/DashboardHistory";
import DashboardProfile from "./pages/DashboardProfile";
import DashboardSubscription from "./pages/DashboardSubscription";
import DashboardWorkout from "./pages/DashboardWorkout";
import DashboardBookings from "./pages/DashboardBookings";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminMembers from "./pages/admin/AdminMembers";
import AdminSubscriptions from "./pages/admin/AdminSubscriptions";
import AdminCheckins from "./pages/admin/AdminCheckins";
import AdminClasses from "./pages/admin/AdminClasses";
import AdminAnnouncements from "./pages/admin/AdminAnnouncements";
import AdminAnalytics from "./pages/admin/AdminAnalytics";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AppProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/trainers" element={<Trainers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/scanner" element={<QRScanner />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/qr" element={<DashboardQR />} />
            <Route path="/dashboard/history" element={<DashboardHistory />} />
            <Route path="/dashboard/profile" element={<DashboardProfile />} />
            <Route path="/dashboard/subscription" element={<DashboardSubscription />} />
            <Route path="/dashboard/workout" element={<DashboardWorkout />} />
            <Route path="/dashboard/bookings" element={<DashboardBookings />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/members" element={<AdminMembers />} />
            <Route path="/admin/subscriptions" element={<AdminSubscriptions />} />
            <Route path="/admin/checkins" element={<AdminCheckins />} />
            <Route path="/admin/classes" element={<AdminClasses />} />
            <Route path="/admin/announcements" element={<AdminAnnouncements />} />
            <Route path="/admin/analytics" element={<AdminAnalytics />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AppProvider>
  </QueryClientProvider>
);

export default App;
