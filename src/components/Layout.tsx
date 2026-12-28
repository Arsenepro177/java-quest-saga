import { Suspense, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

/** Shared frame of every page except battles, which use the whole screen. */
export const Layout = () => {
  const { pathname } = useLocation();
  return (
    <div className="pb-16 md:pb-0">
      <Navbar />
      <Suspense fallback={<div className="min-h-screen" />}><Outlet /></Suspense>
      {pathname !== "/base" && <Footer />}
    </div>
  );
};

/** Starts each page at the top, and opens the password form when a reset link is followed. */
export const RouteEffects = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => event === "PASSWORD_RECOVERY" && navigate("/reset-password"));
    return () => data.subscription.unsubscribe();
  }, [navigate]);
  return null;
};
