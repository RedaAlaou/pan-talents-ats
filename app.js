/* Pan Talents — maquette du futur SI de recrutement (EP-704E, partie II.f)
   Chaque personne se connecte à son propre espace : client, chargé d'affaires, recrutement, expert domaine.
   Données fictives, stockées dans le navigateur (localStorage). */

/* ---------------- données ---------------- */
const DOMAINES = ['IT', 'Conception mécanique', 'Management de projet', 'Commerce'];
const MOTS_CLES = {
  'Développement': ['C++', 'Python', 'Java', 'JavaScript'],
  'Data': ['SQL', 'BD', 'Python', 'Power BI'],
  'Mécanique': ['CAO', 'SolidWorks', 'Catia', 'RDM'],
  'Gestion de projet': ['Agile', 'Scrum', 'MS Project', 'Budget'],
  'Commerce': ['Négociation', 'CRM', 'Prospection'],
};
const TOUS_MC = [...new Set(Object.entries(MOTS_CLES).flatMap(([p, c]) => [p, ...c]))];
const AGENTS = [
  { nom: 'Yasser Benali', domaines: ['IT'] },
  { nom: 'Zakaria Martin', domaines: ['Conception mécanique'] },
  { nom: 'Inès Haddad', domaines: ['Management de projet', 'Commerce'] },
];
const CHAF = { nom: 'Reda Idrissi', clients: ['Nexa Systems', 'Atelier Volta'] };
const CLIENT = { nom: 'Naela Dubois', entreprise: 'Nexa Systems', compte: 'n.dubois@nexa-systems.fr' };
const ED = { nom: 'Soufiane Roux', titre: 'Expert Domaine' };

// Vivier simulé des plateformes partenaires (profils fictifs). err = mots clés mal extraits.
const VIVIER = [
  { nom: 'Yasmine K.', plat: 'LinkedIn', aca: 'Master Informatique — Aix-Marseille Université', pro: 'Développeuse Python — ESN (2 ans)', mc: ['Python', 'SQL', 'Java', 'Agile'] },
  { nom: 'Lucas M.', plat: 'Xing', aca: 'Diplôme d\'ingénieur GII — Polytech Marseille', pro: 'Data analyst — opérateur télécom (1 an)', mc: ['Python', 'Power BI', 'SQL'] },
  { nom: 'Amine B.', plat: 'Monster', aca: 'BUT GEII — Aix-Marseille Université & Université de Toulon', pro: 'Technicien — aéronautique (3 ans)', mc: ['C++', 'CAO', 'RDM'], err: ['Python'] },
  { nom: 'Chloé R.', plat: 'LinkedIn', aca: 'Master MIAGE — Université Lyon 1', pro: 'Cheffe de projet — ESN (4 ans)', mc: ['Scrum', 'Agile', 'Budget', 'MS Project'] },
  { nom: 'Thomas L.', plat: 'LinkedIn', aca: 'Ingénieur — Arts et Métiers', pro: 'Ingénieur conception — motoriste (2 ans)', mc: ['SolidWorks', 'Catia', 'CAO', 'RDM'], err: ['Scrum'] },
  { nom: 'Sofia E.', plat: 'Xing', aca: 'Licence Informatique — Université de Montpellier', pro: 'Développeuse web — start-up (1 an)', mc: ['JavaScript', 'Java', 'SQL'] },
  { nom: 'Nadir H.', plat: 'Monster', aca: 'Master Data Science — Université Paris-Saclay', pro: 'Data engineer — défense (2 ans)', mc: ['Python', 'SQL', 'BD', 'C++'] },
  { nom: 'Emma P.', plat: 'LinkedIn', aca: 'Programme Grande École — KEDGE', pro: 'Commerciale B2B — industrie (3 ans)', mc: ['Négociation', 'CRM', 'Prospection'] },
  { nom: 'Hugo D.', plat: 'Xing', aca: 'DUT Génie mécanique — Université de Toulon', pro: 'Dessinateur — naval (2 ans)', mc: ['CAO', 'SolidWorks'] },
  { nom: 'Léa G.', plat: 'LinkedIn', aca: 'Master Management de projet — IAE Aix-Marseille', pro: 'PMO — logistique (2 ans)', mc: ['MS Project', 'Budget', 'Agile'], err: ['C++'] },
  { nom: 'Rayan S.', plat: 'Monster', aca: 'Ingénieur informatique — ESISA Fès', pro: 'Développeur full-stack (2 ans)', mc: ['Python', 'JavaScript', 'SQL', 'Scrum'] },
  { nom: 'Manon V.', plat: 'LinkedIn', aca: 'Master Génie mécanique — INSA Lyon', pro: 'Ingénieure R&D — automobile (1 an)', mc: ['Catia', 'RDM', 'Python'] },
];

// Rôles : libellé simple + couleur de la personne (avatars, étapes)
const ROLES = {
  client: { long: 'Client', c: 'var(--terra)' },
  chaf: { long: "Chargé d'affaires", c: 'var(--plum)' },
  agr: { long: 'Recrutement', c: 'var(--green)' },
  ed: { long: 'Expert domaine', c: 'var(--ochre)' },
};
// Un compte de démonstration par rôle (mot de passe commun)
const MOT_DE_PASSE = 'demo';
const ACCOUNTS = [
  { id: 'naela', role: 'client', nom: CLIENT.nom, email: CLIENT.compte, titre: `Responsable RH chez ${CLIENT.entreprise}` },
  { id: 'reda', role: 'chaf', nom: CHAF.nom, email: 'r.idrissi@pan-talents.fr', titre: "Chargé d'affaires chez Pan Talents" },
  { id: 'yasser', role: 'agr', nom: AGENTS[0].nom, email: 'y.benali@pan-talents.fr', titre: 'Agent de recrutement chez Pan Talents' },
  { id: 'soufiane', role: 'ed', nom: ED.nom, email: 's.roux@pan-talents.fr', titre: 'Expert domaine chez Pan Talents' },
];

// Étapes du parcours : [statut, nom de l'étape, rôle qui doit agir]
const ETAPES = [
  ['deposee', 'Préparation', 'chaf'],
  ['affectee', 'Publication', 'agr'],
  ['collecte', 'Candidatures', 'agr'],
  ['verif', 'Vérification', 'ed'],
  ['verifiee', 'Sélection', 'agr'],
  ['selection', 'Proposition', 'chaf'],
  ['proposee', 'Décision', 'client'],
  ['validee', 'Terminé', null],
];
// Ce que la personne doit faire (infinitif) / ce qu'elle est en train de faire (présent)
const A_FAIRE = { deposee: 'préparer la fiche de poste', affectee: "publier l'offre", collecte: 'collecter les candidatures', verif: 'vérifier les mots clés', verifiee: 'choisir les meilleurs profils', selection: 'envoyer la proposition au client', proposee: 'décider de la liste proposée' };
const EN_COURS = { deposee: 'prépare la fiche de poste', affectee: "publie l'offre", collecte: 'collecte les candidatures', verif: 'vérifie les mots clés', verifiee: 'choisit les meilleurs profils', selection: 'prépare la proposition', proposee: 'étudie la liste proposée' };

/* ---------------- état ---------------- */
const KEY = 'pt-ats-v4';
const JOUR = 864e5;
let uid = 100;
const cand = (v, statut) => ({ id: 'c' + (uid++), nom: v.nom, plat: v.plat, aca: v.aca, pro: v.pro, mc: [...v.mc, ...(v.err || [])], statut });
const ilYa = (j, h, m) => { const d = new Date(Date.now() - j * JOUR); d.setHours(h, m, 0, 0); return Math.min(d.getTime(), Date.now() - 60000); };

function seed() {
  uid = 100;
  const s = { user: null, log: [], offres: [] };
  const o1 = { id: 'O-101', titre: 'Développeur·se Python / Data', entreprise: 'Nexa Systems', compte: CLIENT.compte, autorises: [], domaine: 'IT', desc: 'Renfort de l\'équipe data : pipelines, API Python, requêtes SQL.', mc: [], nb: 4, limite: '2027-01-15', statut: 'deposee', agent: null, plats: [], cands: [], tour: 1, limiteDepassee: false };
  const o2 = { id: 'O-102', titre: 'Ingénieur·e conception mécanique', entreprise: 'Atelier Volta', compte: 'recrutement@atelier-volta.fr', autorises: [], domaine: 'Conception mécanique', desc: 'Conception de pièces sous Catia / SolidWorks, calculs RDM.', mc: ['Mécanique'], nb: 4, limite: '2026-12-20', statut: 'collecte', agent: 'Zakaria Martin', plats: ['LinkedIn', 'Xing'], cands: [cand(VIVIER[4], 'Extraite'), cand(VIVIER[8], 'Extraite')], tour: 1, limiteDepassee: false };
  const o3 = { id: 'O-103', titre: 'Data engineer', entreprise: 'Nexa Systems', compte: CLIENT.compte, autorises: ['j.morel@nexa-systems.fr'], domaine: 'IT', desc: 'Industrialisation des flux de données.', mc: ['Python', 'SQL', 'BD'], nb: 3, limite: '2026-12-10', statut: 'verif', agent: 'Yasser Benali', plats: ['LinkedIn', 'Monster'], cands: [cand(VIVIER[6], 'Extraite'), cand(VIVIER[2], 'Extraite'), cand(VIVIER[1], 'Extraite')], tour: 1, limiteDepassee: false };
  const o4 = { id: 'O-104', titre: 'Chef·fe de projet IT', entreprise: 'Nexa Systems', compte: CLIENT.compte, autorises: [], domaine: 'Management de projet', desc: 'Pilotage de projets de déploiement SI.', mc: ['Gestion de projet'], nb: 3, limite: '2026-12-01', statut: 'proposee', agent: 'Inès Haddad', plats: ['LinkedIn'], cands: [cand(VIVIER[3], 'Proposée'), cand(VIVIER[9], 'Proposée'), cand(VIVIER[0], 'Proposée')], tour: 1, limiteDepassee: true };
  o3.cands[1].mc = ['C++', 'CAO', 'RDM', 'Python'];
  s.offres = [o1, o2, o3, o4];
  const L = (ts, o, r, t, d) => ({ ts, oid: o.id, r, who: qui(r, o).nom, t, d });
  s.log = [
    L(ilYa(9, 10, 15), o4, 'chaf', 'Fiche de poste créée', 'Mots clés : Gestion de projet. Offre confiée à Inès Haddad.'),
    L(ilYa(8, 14, 40), o4, 'agr', 'Offre publiée', 'Post publié sur LinkedIn.'),
    L(ilYa(6, 9, 5), o4, 'agr', 'Candidatures extraites', '3 profils importés depuis LinkedIn.'),
    L(ilYa(4, 17, 20), o4, 'agr', 'Collecte clôturée', 'Date limite atteinte, 3 candidatures envoyées à Soufiane Roux.'),
    L(ilYa(3, 11, 0), o4, 'ed', 'Mots clés vérifiés', 'Scores recalculés.'),
    L(ilYa(2, 16, 30), o4, 'agr', '3 candidats sélectionnés', 'Score minimum 50 %. Transmis à Reda Idrissi.'),
    L(ilYa(1, 10, 45), o4, 'chaf', 'Proposition envoyée au client', '3 candidats à étudier.'),
    L(ilYa(5, 9, 30), o3, 'chaf', 'Fiche de poste créée', 'Mots clés : Python, SQL, BD. Offre confiée à Yasser Benali.'),
    L(ilYa(4, 15, 0), o3, 'agr', 'Offre publiée', 'Post publié sur LinkedIn et Monster.'),
    L(ilYa(2, 9, 10), o3, 'agr', 'Candidatures extraites', '3 profils importés.'),
    L(ilYa(0, 8, 50), o3, 'agr', 'Collecte clôturée', '3 candidatures envoyées à Soufiane Roux pour vérification.'),
    L(ilYa(3, 14, 0), o2, 'chaf', 'Fiche de poste créée', 'Mots clés : Mécanique. Offre confiée à Zakaria Martin.'),
    L(ilYa(2, 11, 20), o2, 'agr', 'Offre publiée', 'Post publié sur LinkedIn et Xing.'),
    L(ilYa(1, 9, 0), o2, 'agr', 'Candidatures extraites', '2 profils importés.'),
    L(ilYa(0, 8, 30), o1, 'client', 'Nouvelle offre déposée', `Transmise à ${CHAF.nom}.`),
  ].sort((a, b) => b.ts - a.ts);
  return s;
}
let S;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
let filtre = 'toutes';

/* ---------------- utilitaires ---------------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const plur = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const offre = id => S.offres.find(o => o.id === id);
const etape = st => ETAPES.find(e => e[0] === st);
const me = () => ACCOUNTS.find(a => a.id === S.user);
const role = () => me() && me().role;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.k); toast.k = setTimeout(() => t.classList.remove('on'), 2800); }
// Ajoute un événement au fil d'activité ; l'auteur est la personne connectée
function log(t, d, o, r = role()) {
  const who = r === 'sys' ? 'Pan Talents' : r === role() ? me().nom : qui(r, o).nom;
  S.log.unshift({ t, d, r, who, oid: o && o.id, ts: Date.now() });
}
// Mots clés de la fiche « dépliés » : un mot clé parent est remplacé par ses sous-mots clés
function pertinents(o) { const r = new Set(); o.mc.forEach(k => (MOTS_CLES[k] ? MOTS_CLES[k].forEach(c => r.add(c)) : r.add(k))); return r; }
// Score = nb de mots clés pertinents chez le candidat / nb de mots clés de la fiche
function score(o, c) { const r = pertinents(o); if (!r.size) return 0; const hits = new Set(c.mc.filter(k => r.has(k))); return hits.size / r.size; }
const pct = x => Math.round(x * 100) + ' %';
const meterCls = x => x >= 0.6 ? 'hi' : x >= 0.35 ? 'mid' : 'lo';
const scoreMot = x => x >= 0.6 ? 'Très proche' : x >= 0.35 ? 'Intéressant' : 'Éloigné';
const aFaire = (o, r = role()) => { const e = etape(o.statut); return !!e && e[2] === r; };
const owner = o => { const e = etape(o.statut); return e && e[2]; };
const aTraiter = (r = role()) => visibles(r).filter(o => aFaire(o, r)).length;
function visibles(r = role()) {
  if (r === 'client') return S.offres.filter(o => o.entreprise === CLIENT.entreprise);
  if (r === 'chaf') return S.offres.filter(o => CHAF.clients.includes(o.entreprise));
  return S.offres.filter(o => o.statut !== 'deposee');
}
const logVisible = () => { const ids = new Set(visibles().map(o => o.id)); return S.log.filter(l => !l.oid || ids.has(l.oid)); };
const dateFr = d => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const heure = ts => new Date(ts).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const memeJour = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
function jourLabel(ts) {
  if (memeJour(ts, Date.now())) return "Aujourd'hui";
  if (memeJour(ts, Date.now() - JOUR)) return 'Hier';
  return cap(new Date(ts).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }));
}
const quand = ts => memeJour(ts, Date.now()) ? heure(ts) : memeJour(ts, Date.now() - JOUR) ? 'hier' : new Date(ts).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
const prenom = nom => nom.split(' ')[0];
const initiales = nom => nom.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const avatar = (nom, c, cls = '') => `<span class="av ${cls}" style="--c:${c}" aria-hidden="true">${esc(initiales(nom))}</span>`;
const TEINTES = ['#C96B4A', '#7A5C8E', '#2F5D50', '#A9782A', '#5B7FA3', '#9C5B6B'];
const teinte = nom => TEINTES[[...nom].reduce((s, ch) => s + ch.charCodeAt(0), 0) % TEINTES.length];
// La personne qui tient un rôle pour une offre donnée
function qui(r, o) {
  if (r === 'client') return o && o.entreprise !== CLIENT.entreprise ? { nom: 'Client ' + o.entreprise, court: 'le client' } : { nom: CLIENT.nom, court: prenom(CLIENT.nom) };
  if (r === 'chaf') return { nom: CHAF.nom, court: prenom(CHAF.nom) };
  if (r === 'ed') return { nom: ED.nom, court: prenom(ED.nom) };
  const n = (o && o.agent) || 'Agent de recrutement';
  return { nom: n, court: o && o.agent ? prenom(n) : "l'équipe recrutement" };
}
function etatOffre(o) {
  const e = etape(o.statut);
  if (!e[2]) return 'Recrutement terminé';
  if (aFaire(o)) return `À vous : ${A_FAIRE[o.statut]}`;
  return `${cap(qui(e[2], o).court)} ${EN_COURS[o.statut]}`;
}
function contexte(o) {
  const n = o.cands.length;
  switch (o.statut) {
    case 'deposee': return `Nouveau besoin de ${o.entreprise}, à transformer en fiche de poste.`;
    case 'affectee': return o.tour > 1 ? 'Le client a refusé la liste : l\'offre est à republier.' : 'La fiche est prête, il reste à la publier.';
    case 'collecte': return `${plur(n, 'candidature', 'candidatures')} sur ${o.nb} souhaitée${o.nb > 1 ? 's' : ''}.`;
    case 'verif': return `${plur(n, 'profil à relire', 'profils à relire')}.`;
    case 'verifiee': return `${plur(n, 'profil vérifié', 'profils vérifiés')}, à trier par score.`;
    case 'selection': { const k = o.cands.filter(c => c.statut === 'Sélectionnée').length; return `${plur(k, 'candidat retenu', 'candidats retenus')} par ${prenom(o.agent || 'l\'agent')}.`; }
    case 'proposee': { const k = o.cands.filter(c => c.statut === 'Proposée').length; return `${plur(k, 'candidat proposé', 'candidats proposés')} par ${prenom(CHAF.nom)}.`; }
  }
  return '';
}

try { S = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { S = seed(); }
uid = Math.max(uid, ...S.offres.flatMap(o => o.cands.map(c => +c.id.slice(1) + 1)));

/* ---------------- icônes ---------------- */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  offers: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

/* ---------------- routeur ---------------- */
function route() { const [p, id] = location.hash.replace(/^#\/?/, '').split('/'); return { p: p || 'accueil', id: id && decodeURIComponent(id) }; }
const cur = () => { const r = route(); return r.p === 'offre' ? offre(r.id) : null; };
const PAGES = {
  accueil: () => vueAccueil(),
  offres: () => vueOffres(),
  offre: id => { const o = offre(id); return o && visibles().includes(o) ? vueOffre(o) : `<div class="calm">${ic('info')}<p><b>Offre introuvable.</b> Elle n'existe pas ou ne fait pas partie de votre espace. <a href="#/offres">Revenir aux offres</a></p></div>`; },
  nouvelle: () => role() === 'client' ? vueNouvelle() : vueAccueil(),
  activite: () => vueActivite(),
  profil: () => vueProfil(),
};
const TITRES = { accueil: 'Accueil', offres: 'Offres', offre: 'Offre', nouvelle: 'Nouvelle offre', activite: 'Activité', profil: 'Mon profil' };

function render() {
  const r = route();
  if (!me()) {
    if (r.p !== 'connexion') history.replaceState(null, '', '#/connexion');
    $('#app').innerHTML = vueConnexion();
    document.title = 'Connexion · Pan Talents';
    save(); return;
  }
  if (!PAGES[r.p]) { history.replaceState(null, '', '#/accueil'); r.p = 'accueil'; }
  $('#app').innerHTML = shell(r.p, PAGES[r.p](r.id));
  document.title = `${r.p === 'offre' && cur() ? cur().titre : TITRES[r.p]} · Pan Talents`;
  save();
}

/* ---------------- connexion ---------------- */
function vueConnexion() {
  return `<div class="login">
    <section class="login-art">
      <div class="brand"><span class="logo">PT</span><span><strong>Pan Talents</strong><small>Recrutement</small></span></div>
      <h1>Le recrutement, <em>de main en main.</em></h1>
      <p class="lead">Chaque offre passe d'une personne à l'autre, du besoin du client jusqu'aux candidats retenus. Chacun voit ce qu'on attend de lui, rien de plus.</p>
      <ul class="points">
        <li>${ic('check')}Une chose à faire à la fois, clairement expliquée</li>
        <li>${ic('eye')}Toujours savoir qui s'occupe de quoi</li>
        <li>${ic('heart')}Chaque candidat reçoit une réponse</li>
      </ul>
      <div class="relay" aria-hidden="true">${['client', 'chaf', 'agr', 'ed'].map(k => { const a = ACCOUNTS.find(x => x.role === k); return `<div>${avatar(a.nom, ROLES[k].c)}<span>${esc(prenom(a.nom))}<br>${ROLES[k].long}</span></div>`; }).join('')}</div>
    </section>
    <section class="login-side"><div class="login-box">
      <h2>Bon retour parmi nous</h2>
      <p>Connectez-vous pour retrouver votre espace.</p>
      <form id="login-form" novalidate>
        <label for="l-email">Adresse e-mail</label><input id="l-email" type="email" autocomplete="username" placeholder="vous@entreprise.fr">
        <label for="l-pass">Mot de passe</label><input id="l-pass" type="password" autocomplete="current-password" placeholder="••••••••">
        <p class="form-err" id="l-err" role="alert"></p>
        <button class="btn" id="l-submit" type="submit">Se connecter ${ic('arrow')}</button>
      </form>
      <div class="demo"><p>Comptes de démonstration, un par rôle. Mot de passe : <code>${MOT_DE_PASSE}</code></p>
        <div class="demo-grid">${ACCOUNTS.map(a => `<button type="button" data-demo="${a.id}">${avatar(a.nom, ROLES[a.role].c, 'md')}<span><b>${esc(prenom(a.nom))}</b><small>${ROLES[a.role].long}</small></span></button>`).join('')}</div>
      </div>
    </div></section>
  </div>`;
}

/* ---------------- coquille de l'espace ---------------- */
function shell(p, html) {
  const u = me(), r = role(), n = aTraiter();
  const actif = p === 'offre' || p === 'nouvelle' ? 'offres' : p;
  const nav = [['accueil', 'Accueil', 'home'], ['offres', r === 'client' ? 'Mes offres' : 'Offres', 'offers'], ['activite', 'Activité', 'bell'], ['profil', 'Mon profil', 'user']];
  const aujourdhui = cap(new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }));
  const brand = `<a class="brand" href="#/accueil"><span class="logo">PT</span><span><strong>Pan Talents</strong><small>Recrutement</small></span></a>`;
  return `<div class="app">
    <aside class="nav">
      ${brand}
      ${r === 'client' ? `<a class="btn" href="#/nouvelle">${ic('plus')} Nouvelle offre</a>` : ''}
      <nav aria-label="Menu principal">${nav.map(([k, l, i]) => `<a href="#/${k}" class="${actif === k ? 'on' : ''}" ${actif === k ? 'aria-current="page"' : ''}>${ic(i)}<span>${l}</span>${k === 'offres' && n ? `<span class="badge" title="${n} à traiter">${n}</span>` : ''}</a>`).join('')}</nav>
      <div class="nav-help"><b>Besoin d'aide ?</b>${r === 'client' ? `${esc(CHAF.nom)}, votre chargé d'affaires, reste joignable à tout moment.` : 'Chaque offre vous dit qui doit agir, et quoi faire. Suivez les cartes « À faire ».'}</div>
    </aside>
    <div class="main">
      <header class="topbar">
        ${brand}
        <span class="kicker">${aujourdhui}</span>
        <details class="menu">
          <summary aria-label="Mon compte">${avatar(u.nom, ROLES[r].c)}<span><b>${esc(prenom(u.nom))}</b><small>${ROLES[r].long}</small></span>${ic('down')}</summary>
          <div class="menu-pop">
            <div class="menu-id">${avatar(u.nom, ROLES[r].c, 'md')}<div><b>${esc(u.nom)}</b><small>${esc(u.email)}</small></div></div>
            <a href="#/profil">${ic('user')}Mon profil</a>
            <button data-act="reset">${ic('reset')}Réinitialiser la démo</button>
            <button data-act="logout" class="danger">${ic('logout')}Se déconnecter</button>
          </div>
        </details>
      </header>
      <main class="content" id="main">${html}</main>
    </div>
  </div>`;
}
const head = (titre, sous, extra = '') => `<div class="page-head"><div><h2>${titre}</h2>${sous ? `<p>${sous}</p>` : ''}</div>${extra}</div>`;

/* ---------------- accueil ---------------- */
function vueAccueil() {
  const u = me(), list = visibles(), todo = list.filter(o => aFaire(o)), n = todo.length;
  const h = new Date().getHours(), salut = h >= 18 || h < 5 ? 'Bonsoir' : 'Bonjour';
  const phrase = n ? `${n === 1 ? 'Une offre attend' : n + ' offres attendent'} votre action. On vous guide pas à pas.` : 'Rien ne vous attend pour le moment, profitez-en ☕';
  const enCours = list.filter(o => o.statut !== 'validee').length;
  const nbCands = list.reduce((s, o) => s + o.cands.length, 0);
  const finies = list.filter(o => o.statut === 'validee').length;
  const stat = (v, t) => `<div class="stat"><b>${v}</b><span>${t}</span></div>`;
  return `<section class="hello">${avatar(u.nom, ROLES[role()].c, 'xl')}<div><p class="kicker">${esc(u.titre)}</p><h2>${salut} ${esc(prenom(u.nom))}</h2><p>${phrase}</p></div></section>
    <section class="block"><div class="block-head"><h3>À faire</h3>${n ? `<span class="count">${n}</span>` : ''}</div>
      ${n ? `<div class="todos">${todo.map(o => `<a class="todo" href="#/offre/${o.id}"><div class="todo-txt"><small>${esc(o.titre)} · ${esc(o.entreprise)}</small><b>${cap(A_FAIRE[o.statut])}</b><span>${esc(contexte(o))}</span></div><span class="btn">Commencer ${ic('arrow')}</span></a>`).join('')}</div>`
        : `<div class="calm">${ic('check')}<p><b>Tout est à jour.</b> Vous serez prévenu·e dès que quelqu'un aura besoin de vous.</p></div>`}
    </section>
    <div class="stats">${stat(enCours, enCours > 1 ? 'offres en cours' : 'offre en cours')}${stat(nbCands, nbCands > 1 ? 'candidatures reçues' : 'candidature reçue')}${stat(finies, finies > 1 ? 'recrutements terminés' : 'recrutement terminé')}</div>
    <section class="block"><div class="block-head"><h3>Dernières nouvelles</h3><a class="link-more" href="#/activite">Tout voir</a></div>
      <div class="card">${feed(logVisible().slice(0, 5), true)}</div></section>`;
}
function feed(items, relatif) {
  if (!items.length) return '<p class="empty-s">Aucune activité pour l\'instant.</p>';
  return `<ul class="feed">${items.map(l => {
    const o = l.oid && offre(l.oid);
    return `<li>${l.r === 'sys' ? '<span class="av sys" aria-hidden="true">PT</span>' : avatar(l.who, ROLES[l.r] ? ROLES[l.r].c : 'var(--ink-3)')}
      <div><p><b>${esc(l.who)}</b> · ${esc(l.t)}</p>${l.d ? `<p class="d">${esc(l.d)}</p>` : ''}${o && visibles().includes(o) ? `<a class="feed-offer" href="#/offre/${o.id}">${esc(o.titre)}</a>` : ''}</div>
      <time>${relatif ? quand(l.ts) : heure(l.ts)}</time></li>`;
  }).join('')}</ul>`;
}

/* ---------------- offres ---------------- */
function vueOffres() {
  const r = role(), list = visibles();
  const F = {
    toutes: ['Toutes', () => true],
    afaire: ['À faire', o => aFaire(o)],
    encours: ['En cours', o => !aFaire(o) && o.statut !== 'validee'],
    finies: ['Terminées', o => o.statut === 'validee'],
  };
  const shown = list.filter(F[filtre][1]);
  const sous = {
    client: `Les offres de ${CLIENT.entreprise} et où elles en sont.`,
    chaf: `Les offres de vos clients : ${CHAF.clients.join(' et ')}.`,
    agr: "Les offres prises en charge par l'équipe de recrutement.",
    ed: 'Les offres dont les candidatures passent entre vos mains.',
  }[r];
  return head(r === 'client' ? 'Mes offres' : 'Offres', sous, r === 'client' ? `<a class="btn" href="#/nouvelle">${ic('plus')} Nouvelle offre</a>` : '') +
    `<div class="pills">${Object.entries(F).map(([k, [l, f]]) => `<button class="pill ${filtre === k ? 'on' : ''}" data-filtre="${k}" aria-pressed="${filtre === k}">${l}<span>${list.filter(f).length}</span></button>`).join('')}</div>` +
    (shown.length ? `<div class="offers">${shown.map(carteOffre).join('')}</div>` : `<div class="calm">${ic('check')}<p>Aucune offre dans cette catégorie.</p></div>`);
}
function carteOffre(o) {
  const i = ETAPES.findIndex(e => e[0] === o.statut), fin = o.statut === 'validee', todo = aFaire(o), ow = owner(o);
  return `<a class="offer ${todo ? 'todo-on' : ''}" href="#/offre/${o.id}">
    <div class="offer-top"><span class="tag ${todo ? 'tag-todo' : fin ? 'tag-done' : ''}">${todo ? 'À vous' : ETAPES[i][1]}</span><span class="ref">${esc(o.id)}</span></div>
    <h4>${esc(o.titre)}</h4><p class="muted">${esc(o.entreprise)} · ${esc(o.domaine)}</p>
    <div class="bar" title="Étape ${i + 1} sur ${ETAPES.length}"><i style="width:${Math.round(i / (ETAPES.length - 1) * 100)}%"></i></div>
    <div class="offer-foot">${ow ? avatar(qui(ow, o).nom, ROLES[ow].c, 'sm') : `<span class="av sm ok">${ic('check')}</span>`}<span>${esc(etatOffre(o))}</span></div>
  </a>`;
}

/* ---------------- détail d'une offre ---------------- */
function piste(o) {
  const i = ETAPES.findIndex(e => e[0] === o.statut);
  return `<ol class="track" aria-label="Avancement de l'offre">${ETAPES.map((e, j) => {
    const c = e[2] ? ROLES[e[2]].c : 'var(--good)';
    const cls = j < i ? 'done' : j === i ? 'cur' : '';
    const moi = e[2] && e[2] === role() && (e[2] !== 'agr' || o.agent === me().nom);
    const p = e[2] ? (moi ? 'Vous' : cap(qui(e[2], o).court)) : '';
    return `<li class="${cls}" style="--o:${c}" ${j === i ? 'aria-current="step"' : ''}><span class="dot">${j < i || (j === i && !e[2]) ? ic('check') : ''}</span>${e[1]}<span class="who">${esc(p)}</span></li>`;
  }).join('')}</ol>`;
}
function entete(o) {
  return `<section class="card offer-head">
    <div class="oh-top"><div><p class="kicker">Offre ${esc(o.id)}${o.tour > 1 ? ` · relancée ${o.tour - 1} fois` : ''}</p><h2>${esc(o.titre)}</h2><p class="muted">${esc(o.entreprise)} · ${esc(o.domaine)}</p></div>${o.statut === 'validee' ? '<span class="tag tag-done">Terminé</span>' : ''}</div>
    <dl class="facts">
      <div><dt>Date limite</dt><dd>${dateFr(o.limite)}${o.limiteDepassee ? ' <span class="status ko">dépassée</span>' : ''}</dd></div>
      <div><dt>Candidatures souhaitées</dt><dd>${o.nb}</dd></div>
      <div><dt>Recrutement</dt><dd>${o.agent ? `${avatar(o.agent, ROLES.agr.c, 'sm')}${esc(o.agent)}` : 'Pas encore attribuée'}</dd></div>
      <div><dt>Publiée sur</dt><dd>${o.plats.length ? esc(o.plats.join(', ')) : 'Pas encore publiée'}</dd></div>
    </dl>
    ${o.desc && o.desc !== '—' ? `<p class="desc">« ${esc(o.desc)} »</p>` : ''}
    <div class="kw"><span class="kw-l">Mots clés recherchés</span>${o.mc.length ? `<span class="chips">${o.mc.map(k => `<span class="chip fiche">${esc(k)}${MOTS_CLES[k] ? ` <small>(${MOTS_CLES[k].join(', ')})</small>` : ''}</span>`).join('')}</span>` : '<span class="muted">À définir par le chargé d\'affaires</span>'}</div>
    ${piste(o)}
  </section>`;
}
function action(titre, intro, corps) {
  const u = me();
  return `<section class="action"><div class="action-head">${avatar(u.nom, ROLES[role()].c, 'lg')}<div><small>À vous de jouer, ${esc(prenom(u.nom))}</small><h3>${titre}</h3>${intro ? `<p>${intro}</p>` : ''}</div></div><div class="action-body">${corps}</div></section>`;
}
function attente(o) {
  const e = etape(o.statut);
  let h;
  if (!e[2]) {
    const ret = o.cands.filter(c => /Retenue/.test(c.statut)).length;
    h = `<div class="waiting ok"><span class="av lg ok">${ic('check')}</span><div><b>Recrutement terminé.</b><p>Le client a validé la liste : ${plur(ret, 'candidature retenue', 'candidatures retenues')}. Chaque candidat a reçu une réponse.</p></div></div>`;
  } else {
    const p = qui(e[2], o);
    h = `<div class="waiting">${avatar(p.nom, ROLES[e[2]].c, 'lg')}<div><b>${esc(cap(p.court))} ${EN_COURS[o.statut]}.</b><p>Rien à faire de votre côté pour l'instant. Vous serez prévenu·e dès que ce sera votre tour.</p></div></div>`;
  }
  if (o.cands.length) h += `<section class="card pad section"><div class="block-head"><h3>Candidatures</h3><span class="count">${o.cands.length}</span></div>${listeCands(o, { statut: true })}</section>`;
  return h;
}
function listeCands(o, opt = {}) {
  const r = pertinents(o);
  const cs = o.cands.filter(c => !opt.filtre || opt.filtre(c));
  if (!cs.length) return '<p class="empty-s">Aucune candidature pour l\'instant.</p>';
  return `<p class="legend"><span class="chip hit">vert</span> = mot clé recherché par la fiche. Le score compte les mots clés trouvés, sur ${r.size}.</p>
  <div class="cands">${cs.map(c => {
    const sc = score(o, c);
    const stCls = /Retenue|Sélectionnée/.test(c.statut) ? 'ok' : /Non retenue|Écartée|Supprimée/.test(c.statut) ? 'ko' : '';
    return `<article class="cand ${opt.check ? 'has-check' : ''} ${opt.check && c.garde === false ? 'off' : ''}">
      ${opt.check ? `<label class="keep"><input type="checkbox" data-chk="${c.id}" ${c.garde !== false ? 'checked' : ''}><span>Garder</span></label>` : ''}
      <div class="cand-id">${avatar(c.nom, teinte(c.nom), 'md')}<div><b>${esc(c.nom)}</b><small>via ${esc(c.plat)}</small>${opt.statut ? `<span class="status ${stCls}">${esc(c.statut)}</span>` : ''}</div></div>
      <div class="cand-cv"><p><span>Formation</span>${esc(c.aca)}</p><p><span>Expérience</span>${esc(c.pro)}</p></div>
      <div class="cand-kw"><div class="chips">${c.mc.map(k => `<span class="chip ${r.has(k) ? 'hit' : ''}">${esc(k)}${opt.edit ? `<button data-rmkw="${c.id}|${esc(k)}" aria-label="Retirer ${esc(k)}" title="Retirer">×</button>` : ''}</span>`).join('')}</div>
        ${opt.edit ? `<select class="add-kw" data-addkw-sel="${c.id}" aria-label="Ajouter un mot clé à ${esc(c.nom)}"><option value="">+ Ajouter un mot clé</option>${TOUS_MC.filter(k => !c.mc.includes(k) && !MOTS_CLES[k]).map(k => `<option>${esc(k)}</option>`).join('')}</select>` : ''}</div>
      <div class="score"><div class="ring ${meterCls(sc)}" style="--p:${Math.round(sc * 100)}"><b>${pct(sc)}</b></div><small>${scoreMot(sc)}</small></div>
    </article>`;
  }).join('')}</div>`;
}

function vueOffre(o) {
  let h = `<a class="back" href="#/offres">${ic('back')} ${role() === 'client' ? 'Mes offres' : 'Toutes les offres'}</a>` + entete(o);
  const r = role(), st = o.statut;
  if (r === 'client' && st === 'proposee') {
    h += action('Décider de la liste proposée', `${esc(prenom(CHAF.nom))} vous propose ces profils. Décochez ceux qui ne vous conviennent pas, puis validez. Si aucun ne vous plaît, refusez la liste : la recherche repart de zéro.`,
      `${listeCands(o, { check: true, filtre: c => c.statut === 'Proposée' })}
      <div class="actions"><button class="btn-ok" data-act="valider">${ic('check')} Valider la liste</button><button class="btn-danger" data-act="refuser">Refuser la liste</button></div>`);
  } else if (r === 'chaf' && st === 'deposee') {
    h += action('Transformer l\'offre en fiche de poste', `Relisez le besoin du client, précisez-le, puis choisissez les mots clés qui serviront à noter les candidats.`,
      `<label for="c-titre">Intitulé du poste</label><input id="c-titre" value="${esc(o.titre)}">
      <div class="grid2"><div><label for="c-dom">Domaine</label><select id="c-dom">${DOMAINES.map(d => `<option ${d === o.domaine ? 'selected' : ''}>${d}</option>`).join('')}</select></div>
      <div class="grid2"><div><label for="c-nb">Candidatures</label><input id="c-nb" type="number" min="1" value="${o.nb}"></div><div><label for="c-lim">Date limite</label><input id="c-lim" type="date" value="${o.limite}"></div></div></div>
      <label>Mots clés de la fiche</label><p class="help">Cocher une famille (en gras) revient à attendre tous ses mots clés.</p>
      <div class="kwtree">${Object.entries(MOTS_CLES).map(([p, cs]) => `<div class="kwgroup"><label class="parent"><input type="checkbox" data-kw="${esc(p)}" ${o.mc.includes(p) ? 'checked' : ''}><span>${esc(p)}</span></label>${cs.map(c => `<label class="child"><input type="checkbox" data-kw="${esc(c)}" ${o.mc.includes(c) || o.mc.includes(p) ? 'checked' : ''} ${o.mc.includes(p) ? 'disabled' : ''}><span>${esc(c)}</span></label>`).join('')}</div>`).join('')}</div>
      <p class="note">${ic('info')}<span>Une fois la fiche créée, l'offre est confiée automatiquement à un agent de recrutement spécialiste du domaine.</span></p>
      <div class="actions"><button class="btn" data-act="fiche">Créer la fiche de poste ${ic('arrow')}</button></div>`);
  } else if (r === 'chaf' && st === 'selection') {
    h += action('Envoyer la proposition au client', `${esc(prenom(o.agent || 'L\'agent'))} a retenu ces profils. ${esc(qui('client', o).nom)} pourra tous les valider, en retirer certains ou refuser la liste.`,
      `${listeCands(o, { filtre: c => c.statut === 'Sélectionnée' })}
      <div class="actions"><button class="btn" data-act="proposer">Envoyer au client ${ic('arrow')}</button></div>`);
  } else if (r === 'agr' && st === 'affectee') {
    h += action('Publier l\'offre', `Les candidats répondent directement au post depuis leur propre compte. Choisissez où le publier.`,
      `<div class="platforms">${['LinkedIn', 'Xing', 'Monster'].map(p => `<label><input type="checkbox" data-plat="${p}" checked>${p}</label>`).join('')}</div>
      <div class="actions"><button class="btn" data-act="publier">Publier le post ${ic('arrow')}</button></div>`);
  } else if (r === 'agr' && st === 'collecte') {
    const n = o.cands.length, fin = n >= o.nb || o.limiteDepassee;
    h += action('Collecter les candidatures', 'Une fois par jour, lancez l\'extraction depuis les plateformes. Les profils arrivent avec leurs mots clés, et le score est calculé tout seul.',
      `<div class="counter"><b>${n}</b><span>${n > 1 ? 'candidatures' : 'candidature'} sur ${o.nb} souhaitée${o.nb > 1 ? 's' : ''}</span></div>
      <div class="progress"><i style="width:${Math.min(100, n / o.nb * 100)}%"></i></div>
      <div class="actions"><button class="btn" data-act="extraire">Lancer l'extraction du jour</button><button class="btn-quiet" data-act="limite" ${o.limiteDepassee ? 'disabled' : ''}>Simuler la date limite dépassée</button><button class="btn-ok" data-act="cloturer" ${fin ? '' : 'disabled'}>Clôturer la collecte</button>${fin ? '' : '<span class="hint">Possible quand le nombre souhaité est atteint ou la date limite dépassée.</span>'}</div>
      <div style="margin-top:24px">${listeCands(o)}</div>`);
  } else if (r === 'ed' && st === 'verif') {
    h += action('Corriger les mots clés extraits', 'L\'extraction automatique se trompe parfois. Retirez un mot clé faux avec ×, ajoutez un mot clé oublié avec la liste. Le score se met à jour aussitôt.',
      `${listeCands(o, { edit: true })}
      <div class="actions"><button class="btn" data-act="verifier">${ic('check')} Valider les corrections</button></div>`);
  } else if (r === 'agr' && st === 'verifiee') {
    const seuil = o.seuil ?? 0.5, ok = o.cands.filter(c => score(o, c) >= seuil).length;
    h += action('Choisir les meilleurs profils', `Fixez le score minimum. Les profils au-dessus partent chez ${esc(prenom(CHAF.nom))}, les autres recevront une réponse négative.`,
      `<div class="range-row"><label for="seuil">Score minimum</label><input type="range" min="0" max="1" step="0.05" value="${seuil}" id="seuil"><span class="val" id="seuilv">${pct(seuil)}</span><span class="hint">${plur(ok, 'profil retenu', 'profils retenus')}</span></div>
      <div style="margin-top:20px">${listeCands(o)}</div>
      <div class="actions"><button class="btn" data-act="selectionner" ${ok ? '' : 'disabled'}>Transmettre la sélection ${ic('arrow')}</button></div>`);
  } else {
    h += attente(o);
  }
  return h;
}

/* ---------------- nouvelle offre ---------------- */
function vueNouvelle() {
  return `<a class="back" href="#/offres">${ic('back')} Mes offres</a>` +
    head('Nouvelle offre', `Décrivez votre besoin simplement. ${esc(CHAF.nom)}, votre chargé d'affaires, en fera une fiche de poste précise.`) +
    `<section class="card pad form">
      <label for="f-titre">Quel poste voulez-vous pourvoir ?</label><input id="f-titre" placeholder="Par exemple : ingénieur·e logiciel embarqué">
      <label for="f-dom">Dans quel domaine ?</label><select id="f-dom">${DOMAINES.map(d => `<option>${d}</option>`).join('')}</select>
      <div class="grid2"><div><label for="f-nb">Combien de candidatures souhaitez-vous ?</label><input id="f-nb" type="number" min="1" value="3"></div><div><label for="f-lim">Jusqu'à quand ?</label><input id="f-lim" type="date" value="2027-02-01"></div></div>
      <label for="f-desc">Parlez-nous du poste</label><p class="help">Missions, équipe, profil idéal… quelques lignes suffisent.</p><textarea id="f-desc" rows="5"></textarea>
      <div class="actions"><button class="btn" data-act="deposer">Envoyer à ${esc(prenom(CHAF.nom))} ${ic('arrow')}</button><a class="btn-quiet" href="#/offres">Annuler</a></div>
    </section>`;
}

/* ---------------- activité ---------------- */
function vueActivite() {
  const items = logVisible(), jours = [];
  items.forEach(l => { const j = jourLabel(l.ts); const g = jours.find(x => x[0] === j); g ? g[1].push(l) : jours.push([j, [l]]); });
  return head('Activité', 'Tout ce qui s\'est passé sur vos offres, du plus récent au plus ancien.') +
    (jours.length ? jours.map(([j, ls]) => `<section class="day"><h4>${esc(j)}</h4><div class="card">${feed(ls)}</div></section>`).join('') : `<div class="calm">${ic('bell')}<p>Aucune activité pour l'instant.</p></div>`);
}

/* ---------------- profil ---------------- */
function vueProfil() {
  const u = me(), r = role();
  const details = {
    client: [['Entreprise', CLIENT.entreprise], ["Chargé d'affaires", CHAF.nom]],
    chaf: [['Clients suivis', CHAF.clients.join(', ')]],
    agr: [['Domaines', AGENTS[0].domaines.join(', ')], ['Équipe', AGENTS.slice(1).map(a => a.nom).join(', ')]],
    ed: [['Domaines', DOMAINES.join(', ')]],
  }[r];
  const ligne = ([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`;
  const sw = (t, on) => `<label class="switch"><input type="checkbox" ${on ? 'checked' : ''}><span class="sw"></span>${t}</label>`;
  return head('Mon profil', 'Vos informations et vos préférences.') +
    `<section class="card pad profile">${avatar(u.nom, ROLES[r].c, 'xl')}<div><h3>${esc(u.nom)}</h3><p class="muted">${esc(u.titre)}</p></div></section>
    <div class="cols">
      <section class="card pad"><h3>Informations</h3><dl class="info">${[['E-mail', u.email], ['Rôle', ROLES[r].long], ...details].map(ligne).join('')}</dl></section>
      <section class="card pad"><h3>Notifications</h3><p class="help" style="margin-top:4px">Maquette : ces réglages ne sont pas enregistrés.</p>
        ${sw('M\'écrire quand une offre m\'attend', true)}${sw('Résumé de la semaine, le lundi matin', true)}${sw('Notifications sur mon téléphone', false)}</section>
    </div>
    <div class="actions"><button class="btn-quiet" data-act="logout">${ic('logout')} Se déconnecter</button></div>`;
}

/* ---------------- actions ---------------- */
function act(a, o) {
  switch (a) {
    case 'logout': S.user = null; filtre = 'toutes'; location.hash = '#/connexion'; break;
    case 'reset': { const u = S.user; S = seed(); S.user = u; toast('Données de démonstration remises à zéro'); break; }
    case 'deposer': {
      const titre = $('#f-titre').value.trim(); if (!titre) { $('#f-titre').focus(); return toast('Indiquez l\'intitulé du poste'); }
      const id = 'O-' + (100 + S.offres.length + 1);
      const n = { id, titre, entreprise: CLIENT.entreprise, compte: CLIENT.compte, autorises: [], domaine: $('#f-dom').value, desc: $('#f-desc').value.trim() || '—', mc: [], nb: +$('#f-nb').value || 3, limite: $('#f-lim').value, statut: 'deposee', agent: null, plats: [], cands: [], tour: 1, limiteDepassee: false };
      S.offres.unshift(n);
      log('Nouvelle offre déposée', `Transmise à ${CHAF.nom}.`, n, 'client');
      location.hash = '#/offre/' + id; toast(`Offre envoyée à ${prenom(CHAF.nom)}, merci !`); break;
    }
    case 'fiche': {
      o.titre = $('#c-titre').value.trim() || o.titre; o.domaine = $('#c-dom').value; o.nb = +$('#c-nb').value || o.nb; o.limite = $('#c-lim').value || o.limite;
      const mc = [...document.querySelectorAll('[data-kw]:checked:not(:disabled)')].map(i => i.dataset.kw);
      if (!mc.length) return toast('Choisissez au moins un mot clé');
      o.mc = mc;
      const ag = AGENTS.find(x => x.domaines.includes(o.domaine)) || AGENTS[0];
      o.agent = ag.nom; o.statut = 'affectee';
      log('Fiche de poste créée', `Mots clés : ${o.mc.join(', ')}. Offre confiée à ${ag.nom}.`, o); toast(`Fiche créée, offre confiée à ${prenom(ag.nom)}`); break;
    }
    case 'publier': {
      o.plats = [...document.querySelectorAll('[data-plat]:checked')].map(i => i.dataset.plat);
      if (!o.plats.length) return toast('Choisissez au moins une plateforme');
      o.statut = 'collecte'; log('Offre publiée', `Post publié sur ${o.plats.join(', ')}.`, o); toast('Post publié'); break;
    }
    case 'extraire': {
      const dispo = VIVIER.filter(v => !o.cands.some(c => c.nom === v.nom) && o.plats.includes(v.plat));
      const pris = dispo.sort((x, y) => score(o, { mc: y.mc }) - score(o, { mc: x.mc }) + (Math.random() - .5)).slice(0, 2);
      if (!pris.length) return toast('Plus aucun nouveau candidat sur ces plateformes');
      pris.forEach(v => o.cands.push(cand(v, 'Extraite')));
      log('Candidatures extraites', `${plur(pris.length, 'profil importé', 'profils importés')} : ${pris.map(p => p.nom).join(', ')}.`, o); toast(`${plur(pris.length, 'nouvelle candidature', 'nouvelles candidatures')}`); break;
    }
    case 'limite': o.limiteDepassee = true; log('Date limite dépassée', '', o); break;
    case 'cloturer': o.statut = 'verif'; log('Collecte clôturée', `${plur(o.cands.length, 'candidature envoyée', 'candidatures envoyées')} à ${ED.nom} pour vérification.`, o); toast(`Envoyé à ${prenom(ED.nom)} pour vérification`); break;
    case 'verifier': o.cands.forEach(c => c.statut = 'Vérifiée'); o.statut = 'verifiee'; log('Mots clés vérifiés', 'Scores recalculés.', o); toast('Corrections validées, merci !'); break;
    case 'selectionner': {
      const seuil = o.seuil ?? 0.5;
      o.cands.forEach(c => c.statut = score(o, c) >= seuil ? 'Sélectionnée' : 'Écartée (score insuffisant)');
      o.statut = 'selection';
      const n = o.cands.filter(c => c.statut === 'Sélectionnée').length;
      log(`${plur(n, 'candidat sélectionné', 'candidats sélectionnés')}`, `Score minimum ${pct(seuil)}. Transmis à ${CHAF.nom}.`, o); toast(`Sélection transmise à ${prenom(CHAF.nom)}`); break;
    }
    case 'proposer': {
      o.cands.forEach(c => { if (c.statut === 'Sélectionnée') { c.statut = 'Proposée'; c.garde = true; } });
      o.statut = 'proposee';
      log('Proposition envoyée au client', `${plur(o.cands.filter(c => c.statut === 'Proposée').length, 'candidat', 'candidats')} à étudier.`, o); toast(`Proposition envoyée à ${qui('client', o).court}`); break;
    }
    case 'valider': {
      const props = o.cands.filter(c => c.statut === 'Proposée'), gardes = props.filter(c => c.garde !== false);
      if (!gardes.length) return toast('Aucun profil coché : utilisez « Refuser la liste »');
      props.forEach(c => c.statut = c.garde !== false ? 'Retenue (transmise)' : 'Supprimée par le client');
      o.cands.forEach(c => { if (!/Retenue|Supprimée/.test(c.statut)) c.statut = 'Non retenue'; });
      o.statut = 'validee';
      const partiel = gardes.length < props.length;
      log(partiel ? 'Liste validée après suppression' : 'Liste validée', `${plur(gardes.length, 'candidat retenu', 'candidats retenus')}.`, o);
      const oui = o.cands.filter(c => /Retenue/.test(c.statut)).map(c => c.nom), non = o.cands.filter(c => !/Retenue/.test(c.statut)).map(c => c.nom);
      log('Réponses envoyées aux candidats', `Retenus : ${oui.join(', ') || 'aucun'}.${non.length ? ` Non retenus : ${non.join(', ')}.` : ''}`, o, 'sys');
      toast('C\'est validé, merci ! Les candidats sont prévenus.'); break;
    }
    case 'refuser': {
      o.tour++; o.cands = []; o.statut = 'affectee'; o.limiteDepassee = false;
      log('Liste refusée', `La recherche repart : ${o.agent} doit republier l'offre (tour ${o.tour}).`, o); toast('Liste refusée, la recherche repart'); break;
    }
  }
  render();
}

/* ---------------- événements ---------------- */
document.addEventListener('click', e => {
  document.querySelectorAll('details.menu[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });
  const t = e.target.closest('[data-act],[data-rmkw],[data-demo],[data-filtre]');
  if (!t) return;
  if (t.dataset.demo) {
    const a = ACCOUNTS.find(x => x.id === t.dataset.demo);
    $('#l-email').value = a.email; $('#l-pass').value = MOT_DE_PASSE; $('#l-err').textContent = '';
    document.querySelectorAll('[data-demo]').forEach(b => b.classList.toggle('sel', b === t));
    $('#l-submit').focus(); return;
  }
  if (t.dataset.filtre) { filtre = t.dataset.filtre; render(); return; }
  if (t.dataset.rmkw) {
    const [cid, k] = t.dataset.rmkw.split('|'), o = cur(), c = o.cands.find(x => x.id === cid);
    c.mc = c.mc.filter(x => x !== k); log(`Mot clé « ${k} » retiré`, `Chez ${c.nom}.`, o); render(); return;
  }
  if (t.dataset.act) act(t.dataset.act, cur());
});
document.addEventListener('submit', e => {
  if (e.target.id !== 'login-form') return;
  e.preventDefault();
  const em = $('#l-email').value.trim().toLowerCase(), pw = $('#l-pass').value;
  const a = ACCOUNTS.find(x => x.email.toLowerCase() === em);
  if (!a || pw !== MOT_DE_PASSE) { $('#l-err').textContent = 'E-mail ou mot de passe incorrect. Essayez un compte de démonstration ci-dessous.'; return; }
  S.user = a.id; filtre = 'toutes';
  location.hash = '#/accueil'; render(); toast(`Bienvenue ${prenom(a.nom)} !`);
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.kw && MOTS_CLES[t.dataset.kw]) t.closest('.kwgroup').querySelectorAll('.child input').forEach(i => { i.checked = t.checked; i.disabled = t.checked; });
  if (t.dataset.addkwSel !== undefined && t.value) {
    const o = cur(), c = o.cands.find(x => x.id === t.dataset.addkwSel);
    c.mc.push(t.value); log(`Mot clé « ${t.value} » ajouté`, `Chez ${c.nom}.`, o); render();
  }
  if (t.dataset.chk) {
    const o = cur(); o.cands.find(c => c.id === t.dataset.chk).garde = t.checked; save();
    t.closest('.cand').classList.toggle('off', !t.checked);
    const props = o.cands.filter(c => c.statut === 'Proposée'), n = props.filter(c => c.garde !== false).length;
    const b = $('[data-act=valider]'); if (b) b.innerHTML = `${ic('check')} ${n === props.length ? 'Valider la liste' : `Valider ${n} profil${n > 1 ? 's' : ''} sur ${props.length}`}`;
  }
  if (t.id === 'seuil') render();
});
document.addEventListener('input', e => {
  if (e.target.id === 'seuil') { const o = cur(); o.seuil = +e.target.value; $('#seuilv').textContent = pct(o.seuil); }
});
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
render();
