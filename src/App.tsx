import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "./components/Navbar";
import { ArenaProvider } from "./hooks/ArenaProvider";
import Index from "./pages/Index";

const Formations = lazy(() => import("./pages/Formations"));
const Formation = lazy(() => import("./pages/Formation"));
const Arena = lazy(() => import("./pages/Arena"));
const Battle = lazy(() => import("./pages/Battle"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const Profile = lazy(() => import("./pages/Profile"));
const Auth = lazy(() => import("./pages/Auth"));
const NotFound = lazy(() => import("./pages/NotFound"));
// Archives Java
const Archives = lazy(() => import("./pages/Archives"));
const Lessons = lazy(() => import("./pages/Lessons"));
const Lesson = lazy(() => import("./pages/Lesson"));
const Certificate = lazy(() => import("./pages/Certificate"));
const Quests = lazy(() => import("./pages/Quests"));
const Quest = lazy(() => import("./pages/Quest"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <ArenaProvider>
          <Navbar />
          {/* La marge basse laisse la place à la barre d'onglets mobile. */}
          <div className="pb-16 md:pb-0">
            <Suspense fallback={<div className="min-h-screen" />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/formations" element={<Formations />} />
                <Route path="/formation/:language/:id" element={<Formation />} />
                <Route path="/arena" element={<Arena />} />
                <Route path="/combat/:id" element={<Battle />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/archives" element={<Archives />} />
                <Route path="/lessons" element={<Lessons />} />
                <Route path="/lesson/:id" element={<Lesson />} />
                <Route path="/certificate" element={<Certificate />} />
                <Route path="/quests" element={<Quests />} />
                <Route path="/quest/:id" element={<Quest />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
        </ArenaProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
