# Marginalia v14

Plateforme d'organisation personnelle et scolaire — planning adaptatif, notes pondérées, projets, Pomodoro, bibliothèques.

## Fichiers

| Fichier | Description |
|---------|-------------|
| `Marginalia_v14.html` | Application complète (fichier unique autonomous) |
| `index.html` | Copie pour déploiement (même contenu) |
| `manifest.webmanifest` | Manifest PWA |
| `marginalia-sw.js` | Service Worker pour le hors-ligne |
| `marginalia-config.js` | Configuration Supabase (à remplir) |

## Mise en route

1. Ouvre `index.html` dans un navigateur moderne (Chrome, Firefox, Safari, Edge)
2. Clique « Continuer sans compte » pour utiliser l'app en mode invité (données locales)
3. Ou crée un espace local protégé par mot de passe
4. Pour la synchro cloud : configure Supabase dans `marginalia-config.js`

## Corrections V14

### Sauvegarde
- Statut de sauvegarde correctement mis à jour en mode invité
- Snapshot capturé au moment de l'exécution (pas à la mise en file)
- Migration automatique des données invitées v13 → v14
- Gestion des quotas de stockage avec messages d'erreur clairs

### Synchronisation cloud
- Ne jamais écraser les données cloud si la lecture a échoué
- Distinction base vide / erreur réseau
- Messages d'erreur compréhensibles

### Emploi du temps
- Interface compacte et intuitive
- Formulaire simplifié (matière, jour, début, fin)
- Détails (salle, professeur) dans une section repliable
- Fonction de modification (`editTimetableSlot`)
- Confirmation avant suppression

### Notes & simulation
- Simulation qui ne remplace plus de note existante
- Indication de la période simulée
- Gestion des cas où toutes les places sont occupées

### Import CSV
- Parseur complet : guillemets, virgules dans les champs, guillemets échappés, retours à la ligne
- Messages d'erreur compréhensibles

### Validation des données
- `sanitizeState()` enrichi : longueurs max, plages numériques, types stricts
- Protection contre les injections et les attaques par déni de service

### Sécurité
- Suppression des échéances avec confirmation
- Nettoyage des données orphelines (done, srs)
- Changement de mot de passe avec invalidation des snapshots

## Configuration Supabase

1. Crée un projet sur [supabase.com](https://supabase.com)
2. Exécute ce SQL dans l'editeur SQL :

```sql
create table if not exists marginalia_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table marginalia_data enable row level security;

create policy "Users can read own data" on marginalia_data
  for select using (auth.uid() = user_id);

create policy "Users can insert own data" on marginalia_data
  for insert with check (auth.uid() = user_id);

create policy "Users can update own data" on marginalia_data
  for update using (auth.uid() = user_id);

create policy "Users can delete own data" on marginalia_data
  for delete using (auth.uid() = user_id);
```

3. Copie l'URL et la clé anon dans `marginalia-config.js`

## Tests effectués

- ✅ Syntaxe JavaScript validée (extraction et parsing)
- ✅ Structure HTML vérifiée
- ✅ Références de version mises à jour
- ✅ Fichiers annexes créés

## Tests non effectués (nécessitent un navigateur)

- Tests fonctionnels en conditions réelles
- Synchronisation Supabase (nécessite un projet configuré)
- Service Worker / PWA (nécessite HTTPS ou localhost)
- Tests sur mobile

## Migration des données

Les données invitées de la v13 (`marginalia:guest:v13`) sont automatiquement migrées vers la v14 (`marginalia:guest:v14`) au premier démarrage. L'ancienne clé est supprimée après migration réussie.

Les exports au format `marginalia-v13` restent importables.

## Licence

Usage personnel et éducatif.
