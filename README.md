# Clash of Devs

Apprendre JavaScript et Python en combattant : des formations du débutant au professionnel, et des duels de code où le premier à résoudre le problème gagne.

## Lancer le projet

```sh
npm install
npm run dev     # http://localhost:8080
npm test        # règles du jeu et validité des exercices (demande python3)
```

## Activer les duels entre joueurs

Les duels, les niveaux et le classement sont arbitrés par la base Supabase. Exécute une fois `supabase/migrations/20261228120000_arena.sql` dans l'éditeur SQL du projet Supabase. Tant que ce n'est pas fait, l'application propose seulement les combats contre l'ordinateur, avec une progression gardée dans le navigateur.

## Mise en ligne

Le site est publié par Vercel sur https://questsaga.vercel.app à partir de la branche `main` de ce dépôt. `vercel.json` renvoie toutes les pages vers `index.html` ; sans lui, recharger une page donne une erreur 404. L'adresse du site doit aussi être indiquée dans Supabase (Authentication, URL Configuration, Site URL).

## Où se trouve quoi

- `src/lib/arena/challenges.ts` : les défis de combat (5 domaines, 4 paliers)
- `src/lib/training.ts` : les leçons
- `src/lib/arena/rules.ts` : niveaux, séries, trophées (mêmes règles que la migration SQL)
- `src/lib/arena/backend.ts` : arbitre en ligne (Supabase) et arbitre local (invités)
- `src/lib/runner/` : exécution du code du joueur dans un Web Worker, Python passant par Pyodide

Pour ajouter un défi : l'écrire dans `challenges.ts`, l'ajouter à la table `arena_challenges` par une nouvelle migration, et donner sa solution dans `tests/solutions.py`.

## Limite connue

Le code s'exécute dans le navigateur du joueur, qui annonce lui-même le nombre de tests réussis. La base décide du vainqueur, du temps et des récompenses, mais un tricheur déterminé peut annoncer une fausse réussite. Avant toute compétition à enjeu, il faudra rejouer le code côté serveur.
