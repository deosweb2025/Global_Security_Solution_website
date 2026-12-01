import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingCallButton from "./FloatingCallButton";
import ScrollToTop from "../common/ScrollToTop";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#12141a] text-slate-100 selection:bg-[#dc2626] selection:text-white font-sans">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1 w-full">
        <Outlet />
      </div>
      <FloatingCallButton />
      <Footer />
    </div>
  );
}
