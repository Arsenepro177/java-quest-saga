import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { UserProfile } from "@/components/UserProfile";
import { useAuth } from "@/hooks/use-auth";
import { APP_NAME } from "@/lib/arena/rules";

/** Les premiers contenus de la plateforme, en Java et en anglais. */
const Archives = () => {
  const { user } = useAuth();
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <SEO title={`Archives Java | ${APP_NAME}`} />
      <h1 className="text-4xl">Archives Java</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Les premiers cours, en anglais. Leur correction est approximative : elle cherche des mots-clés dans ton code sans l'exécuter.
      </p>
      <div className="mt-6 flex flex-wrap gap-4">
        <Link to="/lessons" className="btn-stone">Leçons</Link>
        <Link to="/quests" className="btn-stone">Quêtes</Link>
      </div>
      {user && <div className="mt-12"><UserProfile /></div>}
    </main>
  );
};

export default Archives;
