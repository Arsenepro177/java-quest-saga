import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout, RouteEffects } from "./components/Layout";
import { ArenaProvider } from "./hooks/ArenaProvider";
import Landing from "./pages/Landing";

const Base = lazy(() => import("./pages/Base"));
const Learn = lazy(() => import("./pages/Learn"));
const LearnLesson = lazy(() => import("./pages/LearnLesson"));
const Arena = lazy(() => import("./pages/Arena"));
const Battle = lazy(() => import("./pages/Battle"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const Profile = lazy(() => import("./pages/Profile"));
const Auth = lazy(() => import("./pages/Auth"));
const NotFound = lazy(() => import("./pages/NotFound"));
// Java archive
const Archive = lazy(() => import("./pages/Archive"));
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
          <RouteEffects />
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes>
              <Route path="/battle/:id" element={<Battle />} />
              <Route element={<Layout />}>
                <Route path="/" element={<Landing />} />
                <Route path="/base" element={<Base />} />
                <Route path="/learn" element={<Learn />} />
                <Route path="/learn/:language/:id" element={<LearnLesson />} />
                <Route path="/arena" element={<Arena />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/login" element={<Auth key="login" view="login" />} />
                <Route path="/signup" element={<Auth key="signup" view="signup" />} />
                <Route path="/forgot-password" element={<Auth key="forgot" view="forgot" />} />
                <Route path="/reset-password" element={<Auth key="reset" view="reset" />} />
                <Route path="/archive" element={<Archive />} />
                <Route path="/lessons" element={<Lessons />} />
                <Route path="/lesson/:id" element={<Lesson />} />
                <Route path="/certificate" element={<Certificate />} />
                <Route path="/quests" element={<Quests />} />
                <Route path="/quest/:id" element={<Quest />} />
                {/* Addresses used before the project moved to English */}
                <Route path="/auth" element={<Navigate to="/login" replace />} />
                <Route path="/formations" element={<Navigate to="/learn" replace />} />
                <Route path="/archives" element={<Navigate to="/archive" replace />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </ArenaProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
