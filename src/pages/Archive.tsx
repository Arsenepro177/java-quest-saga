import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { UserProfile } from "@/components/UserProfile";
import { useAuth } from "@/hooks/use-auth";
import { APP_NAME } from "@/lib/arena/rules";

/** The platform's original Java content. */
const Archive = () => {
  const { user } = useAuth();
  return (
    <main id="main" className="mx-auto max-w-4xl px-4 py-10">
      <SEO title={`Java archive | ${APP_NAME}`} />
      <h1 className="text-4xl">Java archive</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        The original lessons. Their grading is approximate: it looks for keywords in your code without running it.
      </p>
      <div className="mt-6 flex flex-wrap gap-4">
        <Link to="/lessons" className="btn-stone">Lessons</Link>
        <Link to="/quests" className="btn-stone">Quests</Link>
      </div>
      {user && <div className="mt-12"><UserProfile /></div>}
    </main>
  );
};

export default Archive;
