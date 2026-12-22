/* Marginalia — Configuration cloud Supabase
 *
 * Pour activer la synchronisation cloud :
 * 1. Crée un projet sur https://supabase.com
 * 2. Copie l'URL et la clé anon depuis Settings > API
 * 3. Remplace les valeurs ci-dessous
 * 4. Exécute le script SQL de configuration des tables et politiques RLS
 *
 * NE JAMAIS mettre de clé secrète (service_role) dans ce fichier.
 * La clé anon est publique par conception et protégée par les politiques RLS.
 */
window.MARGINALIA_CONFIG = {
  supabaseUrl: "VOTRE-URL-SUPABASE",
  supabaseAnonKey: "VOTRE-CLE-ANON"
};
