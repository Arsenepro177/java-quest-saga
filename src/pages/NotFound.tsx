import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { APP_NAME } from "@/lib/arena/rules";

const NotFound = () => (
  <main id="main" className="grid min-h-[70vh] place-items-center px-4 text-center">
    <SEO title={`Page not found | ${APP_NAME}`} />
    <div>
      <h1 className="text-4xl">This page does not exist</h1>
      <p className="mt-2 text-muted-foreground">The link may be old or mistyped.</p>
      <Link to="/" className="btn-attack mt-6">Back to home</Link>
    </div>
  </main>
);

export default NotFound;
