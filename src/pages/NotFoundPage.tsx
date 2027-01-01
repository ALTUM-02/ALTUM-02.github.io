import { Link } from "react-router-dom";
import { Home } from "lucide-react";

function NotFoundPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      <p aria-hidden className="text-[120px] md:text-[160px] font-black leading-none gradient-text">404</p>
      <h1 className="mt-6 mb-3 text-2xl font-black text-ink">Page Not Found</h1>
      <p className="mb-8 text-muted">This page does not exist or has moved.</p>
      <Link to="/" className="shimmer flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-brand">
        <Home size={16} /> Go Home
      </Link>
    </div>
  );
}

export default NotFoundPage;
