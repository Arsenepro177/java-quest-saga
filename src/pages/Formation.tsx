import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Examples, LanguagePicker, Prose, Workbench } from "@/components/game/Workbench";
import { SEO } from "@/components/SEO";
import { lessonKey, useTraining } from "@/hooks/use-training";
import { APP_NAME, LANGUAGE_LABEL, TIER_LABEL, type Language } from "@/lib/arena/rules";
import { lessonById, training } from "@/lib/training";
import NotFound from "./NotFound";

const Formation = () => {
  const params = useParams();
  const navigate = useNavigate();
  const { done, complete, isUnlocked } = useTraining();
  const [hintFor, setHintFor] = useState<string | null>(null);
  const lesson = lessonById(params.id ?? "");
  if (!lesson || !Object.hasOwn(LANGUAGE_LABEL, params.language ?? "")) return <NotFound />;

  const language = params.language as Language;
  const key = lessonKey(language, lesson.id);
  const next = training[training.indexOf(lesson) + 1];

  if (!isUnlocked(language, lesson.tier))
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-3xl">Palier verrouillé</h1>
        <p className="mt-2 text-muted-foreground">Termine d'abord les leçons des paliers précédents en {LANGUAGE_LABEL[language]}.</p>
        <Link to="/formations" className="btn-stone mt-6">Voir les formations</Link>
      </main>
    );

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <SEO title={`${lesson.title} | ${APP_NAME}`} description={lesson.theory[0]} />
      <Link to="/formations" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Formations</Link>
      <div className="mt-4 grid gap-10 lg:grid-cols-2">
        <article className="min-w-0">
          <p className="text-sm text-ember">{TIER_LABEL[lesson.tier]}</p>
          <h1 className="text-4xl">{lesson.title}</h1>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            {lesson.theory.map((p) => <p key={p}><Prose>{p}</Prose></p>)}
          </div>
          <pre className="mt-6 overflow-x-auto rounded-md border bg-card p-4 font-mono text-sm leading-relaxed">{lesson.example[language]}</pre>
        </article>

        <section className="min-w-0">
          <h2 className="text-2xl">À toi de jouer</h2>
          <p className="mb-4 mt-2 leading-relaxed"><Prose>{lesson.prompt}</Prose></p>
          <div className="mb-4"><Examples exercise={lesson} language={language} count={1} /></div>
          <Workbench
            exercise={lesson}
            language={language}
            draftKey={lesson.id}
            runLabel="Vérifier"
            onReport={(r) => r.passed === lesson.tests.length && void complete(key)}
            toolbar={<LanguagePicker value={language} onChange={(l) => navigate(`/formation/${l}/${lesson.id}`, { replace: true })} />}
          />
          {hintFor === lesson.id ? (
            <p className="mt-4 border-l-2 border-ember pl-3"><Prose>{lesson.hint}</Prose></p>
          ) : (
            <button type="button" onClick={() => setHintFor(lesson.id)} className="mt-4 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">Voir un indice</button>
          )}
          {done.has(key) && (
            <div className="mt-6 flex flex-wrap items-center gap-4 rounded-md border border-win/50 bg-card p-4">
              <p className="flex-1 font-medium">Leçon terminée.</p>
              <Link to={next ? `/formation/${language}/${next.id}` : "/arena"} className="btn-stone">{next ? next.title : "Entrer dans l'arène"}</Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Formation;
