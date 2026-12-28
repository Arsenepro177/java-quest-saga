import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { APP_NAME } from "@/lib/arena/rules";

const NotFound = () => (
  <main className="grid min-h-[70vh] place-items-center px-4 text-center">
    <SEO title={`Page introuvable | ${APP_NAME}`} />
    <div>
      <h1 className="text-4xl">Cette page n'existe pas</h1>
      <Link to="/" className="btn-attack mt-6">Retour au camp</Link>
    </div>
  </main>
);

export default NotFound;
