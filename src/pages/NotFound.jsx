import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import { ShieldAlert, Home, Phone } from "lucide-react";
import { siteData } from "../data/siteData";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center py-24 relative security-pattern">
      <Container className="text-center relative z-10">
        <div className="max-w-xl mx-auto p-8 sm:p-12 rounded-3xl glass-card border border-[#dc2626]/35 shadow-2xl">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#273847] border border-[#dc2626]/30 flex items-center justify-center text-amber-400">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-[#f87171] block mb-2">
            Perimeter Security Alert
          </span>

          <h1
            className="text-4xl sm:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            404 — Access Unrestricted
          </h1>

          <p className="text-sm text-slate-200 leading-relaxed mb-8">
            The requested sector or URL does not exist or has been relocated within our perimeter. Please return to headquarters or contact our Kolkata control desk.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 to-amber-700 text-slate-950 shadow-md hover:from-amber-400 hover:to-amber-500 transition-all"
            >
              <Home className="w-4 h-4" />
              <span>Return to Home</span>
            </Link>

            <a
              href={`tel:${siteData.contact.primaryPhone}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-[#2e4050] hover:bg-[#395064] text-slate-200 border border-slate-700"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call Helpline</span>
            </a>
          </div>
        </div>
      </Container>
    </main>
  );
}
