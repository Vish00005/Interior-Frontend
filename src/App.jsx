import { useEffect } from "react";
import { Routes, Route, Outlet, useLocation, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Listing from "./pages/Listing";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import ManageListing from "./pages/ManageListing";
import GetQuotation from "./pages/GetQuotation";
import Tenders from "./pages/Tenders";
import Inquiries from "./pages/Inquiries";
import UpgradeMembership from "./pages/UpgradeMembership";
import Reviews from "./pages/Reviews";
import Favorites from "./pages/Favorites";
import Referrals from "./pages/Referrals";
import MagazineSubscribe from "./pages/MagazineSubscribe";
import MagazineHistory from "./pages/MagazineHistory";
import MagazineSubscription from "./pages/MagazineSubscription";
import SupportTickets from "./pages/SupportTickets";
import { AuthProvider } from "./auth";
import { DESIGNERS, VENDORS, POP } from "./data";

function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route
            path="vendors"
            element={<Listing key="v" data={VENDORS} cats={POP} />}
          />
          <Route
            path="architects"
            element={
              <Listing
                key="a"
                data={DESIGNERS}
                cats={["Interior Designers", "Architects"]}
              />
            }
          />
          <Route
            path="open-inquiries"
            element={<Navigate to="/my-account/tenders" replace />}
          />
          <Route path="my-account/profile" element={<Profile />} />
          <Route path="my-account/dashboard" element={<Dashboard />} />
          <Route path="my-account/manage-listing" element={<ManageListing />} />
          <Route path="my-account/rfq" element={<GetQuotation />} />
          <Route path="my-account/tenders" element={<Tenders />} />
          <Route path="my-account/inquiries" element={<Inquiries />} />
          <Route
            path="my-account/upgrade-membership"
            element={<UpgradeMembership />}
          />
          <Route path="my-account/reviews" element={<Reviews />} />
          <Route path="my-account/favorites" element={<Favorites />} />
          <Route path="my-account/referrals" element={<Referrals />} />
          <Route
            path="my-account/magazine/subscription"
            element={<MagazineSubscription />}
          />
          <Route
            path="my-account/magazine/subscribe"
            element={<MagazineSubscribe />}
          />
          <Route
            path="my-account/magazine/history"
            element={<MagazineHistory />}
          />
          <Route
            path="my-account/support-tickets"
            element={<SupportTickets />}
          />
          <Route
            path="my-account"
            element={<Navigate to="/my-account/profile" replace />}
          />
        </Route>
        <Route path="login" element={<Login />} />
        <Route path="sign-up" element={<SignUp />} />
      </Routes>
    </AuthProvider>
  );
}
