/* Pan Talents · ATS — maquette du futur SI (EP-704E, partie II.f)
   Rôles : Compte client, Chargé d'affaires (ChAf), Agent de recrutement (AgR), Expert Domaine (ED).
   Données fictives, stockées dans le navigateur (localStorage). */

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
  { nom: 'Sarah Benali', domaines: ['IT'] },
  { nom: 'Hugo Martin', domaines: ['Conception mécanique'] },
  { nom: 'Inès Haddad', domaines: ['Management de projet', 'Commerce'] },
];
const CHAF = { nom: 'Karim Idrissi', clients: ['Nexa Systems', 'Atelier Volta'] };
const CLIENT = { nom: 'Claire Dubois', entreprise: 'Nexa Systems', compte: 'c.dubois@nexa-systems.fr' };
const ED = { nom: 'Paul Roux', titre: 'Expert Domaine' };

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

// Étapes du parcours : [statut, nom de l'étape, rôle qui doit agir]
const ETAPES = [
  ['deposee', 'Fiche de poste', 'chaf'],
  ['affectee', 'Publication', 'agr'],
  ['collecte', 'Collecte', 'agr'],
  ['verif', 'Vérification', 'ed'],
  ['verifiee', 'Sélection', 'agr'],
  ['selection', 'Proposition', 'chaf'],
  ['proposee', 'Décision client', 'client'],
  ['validee', 'Clôturée', null],
];
const ROLES = {
  client: { label: 'Client', long: 'Compte client', c: 'var(--client)', bg: 'var(--client-bg)' },
  chaf: { label: 'ChAf', long: "Chargé d'affaires", c: 'var(--chaf)', bg: 'var(--chaf-bg)' },
  agr: { label: 'AgR', long: 'Agent de recrutement', c: 'var(--agr)', bg: 'var(--agr-bg)' },
  ed: { label: 'Expert', long: 'Expert Domaine', c: 'var(--ed)', bg: 'var(--ed-bg)' },
};

/* ---------------- état ---------------- */
let uid = 100;
const cand = (v, statut) => ({ id: 'c' + (uid++), nom: v.nom, plat: v.plat, aca: v.aca, pro: v.pro, mc: [...v.mc, ...(v.err || [])], statut });
function seed() {
  const s = { role: 'client', sel: null, log: [], offres: [] };
  const o1 = { id: 'O-101', titre: 'Développeur·se Python / Data', entreprise: 'Nexa Systems', compte: CLIENT.compte, autorises: [], domaine: 'IT', desc: 'Renfort de l\'équipe data : pipelines, API Python, requêtes SQL.', mc: [], nb: 4, limite: '2027-01-15', statut: 'deposee', agent: null, plats: [], cands: [], tour: 1, limiteDepassee: false };
  const o2 = { id: 'O-102', titre: 'Ingénieur·e conception mécanique', entreprise: 'Atelier Volta', compte: 'recrutement@atelier-volta.fr', autorises: [], domaine: 'Conception mécanique', desc: 'Conception de pièces sous Catia / SolidWorks, calculs RDM.', mc: ['Mécanique'], nb: 4, limite: '2026-12-20', statut: 'collecte', agent: 'Hugo Martin', plats: ['LinkedIn', 'Xing'], cands: [cand(VIVIER[4], 'Extraite'), cand(VIVIER[8], 'Extraite')], tour: 1, limiteDepassee: false };
  const o3 = { id: 'O-103', titre: 'Data engineer', entreprise: 'Nexa Systems', compte: CLIENT.compte, autorises: ['j.morel@nexa-systems.fr'], domaine: 'IT', desc: 'Industrialisation des flux de données.', mc: ['Python', 'SQL', 'BD'], nb: 3, limite: '2026-12-10', statut: 'verif', agent: 'Sarah Benali', plats: ['LinkedIn', 'Monster'], cands: [cand(VIVIER[6], 'Extraite'), cand(VIVIER[2], 'Extraite'), cand(VIVIER[1], 'Extraite')], tour: 1, limiteDepassee: false };
  const o4 = { id: 'O-104', titre: 'Chef·fe de projet IT', entreprise: 'Nexa Systems', compte: CLIENT.compte, autorises: [], domaine: 'Management de projet', desc: 'Pilotage de projets de déploiement SI.', mc: ['Gestion de projet'], nb: 3, limite: '2026-12-01', statut: 'proposee', agent: 'Inès Haddad', plats: ['LinkedIn'], cands: [cand(VIVIER[3], 'Proposée'), cand(VIVIER[9], 'Proposée'), cand(VIVIER[0], 'Proposée')], tour: 1, limiteDepassee: true };
  o3.cands[1].mc = ['C++', 'CAO', 'RDM', 'Python'];
  s.offres = [o1, o2, o3, o4];
  s.sel = null;
  s.log = [{ t: 'Démo initialisée', d: '4 offres, chacune à une étape différente du processus', r: null }];
  return s;
}
let S;
try { S = JSON.parse(localStorage.getItem('pt-ats-v2')) || seed(); } catch (e) { S = seed(); }
const save = () => { try { localStorage.setItem('pt-ats-v2', JSON.stringify(S)); } catch (e) {} };

/* ---------------- utilitaires ---------------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const offre = id => S.offres.find(o => o.id === id);
const etape = st => ETAPES.find(e => e[0] === st);
const log = (t, d, r) => { S.log.unshift({ t, d, r: r || S.role, h: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) }); };
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.k); toast.k = setTimeout(() => t.classList.remove('on'), 2600); }
// Mots clés de la fiche « dépliés » : un mot clé parent est remplacé par ses sous-mots clés
function pertinents(o) { const r = new Set(); o.mc.forEach(k => (MOTS_CLES[k] ? MOTS_CLES[k].forEach(c => r.add(c)) : r.add(k))); return r; }
// Score = nb de mots clés pertinents chez le candidat / nb de mots clés de la fiche
function score(o, c) { const r = pertinents(o); if (!r.size) return 0; const hits = new Set(c.mc.filter(k => r.has(k))); return hits.size / r.size; }
const pct = x => Math.round(x * 100) + ' %';
const aFaire = (o, role) => { const e = etape(o.statut); return e && e[2] === role; };
const owner = o => { const e = etape(o.statut); return e && e[2]; };
const ownerColor = o => owner(o) ? ROLES[owner(o)].c : 'var(--ink-3)';
const aTraiter = role => visibles(role).filter(o => aFaire(o, role)).length;
function visibles(role = S.role) {
  if (role === 'client') return S.offres.filter(o => o.entreprise === CLIENT.entreprise);
  if (role === 'chaf') return S.offres.filter(o => CHAF.clients.includes(o.entreprise));
  return S.offres.filter(o => o.statut !== 'deposee');
}
const dateFr = d => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
// Ce que la personne doit faire à chaque étape (à l'infinitif)
const A_FAIRE = { deposee: 'préparer la fiche de poste', affectee: "publier l'offre", collecte: 'collecter les candidatures', verif: 'vérifier les mots clés', verifiee: 'sélectionner les candidatures', selection: 'envoyer la proposition au client', proposee: 'décider de la liste proposée' };
const prenom = nom => nom.split(' ')[0];
const initiales = nom => nom.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const avatar = (nom, c, cls = '') => `<span class="av ${cls}" style="--c:${c}" aria-hidden="true">${esc(initiales(nom))}</span>`;
// La personne qui tient un rôle pour une offre donnée
function qui(role, o) {
  if (role === 'client') return o && o.entreprise !== CLIENT.entreprise ? { nom: 'Client ' + o.entreprise, court: 'le client' } : { nom: CLIENT.nom, court: prenom(CLIENT.nom) };
  if (role === 'chaf') return { nom: CHAF.nom, court: prenom(CHAF.nom) };
  if (role === 'ed') return { nom: ED.nom, court: prenom(ED.nom) };
  const n = (o && o.agent) || 'Agent de recrutement';
  return { nom: n, court: o && o.agent ? prenom(n) : "l'agent" };
}
function etatOffre(o) {
  const e = etape(o.statut);
  if (!e[2]) return 'Recrutement terminé';
  if (aFaire(o, S.role)) return `À vous : ${A_FAIRE[o.statut]}`;
  const p = qui(e[2], o).court;
  return `${p.charAt(0).toUpperCase() + p.slice(1)} doit ${A_FAIRE[o.statut]}`;
}

/* ---------------- rendu ---------------- */
function render() {
  document.body.dataset.theme = S.role;
  $('#roles').innerHTML = Object.entries(ROLES).map(([k, r]) => {
    const n = aTraiter(k);
    return `<button data-role="${k}" class="${S.role === k ? 'on' : ''}" style="--c:${r.c}" aria-pressed="${S.role === k}"><i></i>${r.long}${n ? `<span class="n" title="${n} offre(s) à traiter">${n}</span>` : ''}</button>`;
  }).join('');
  const rc = ROLES[S.role].c;
  const ident = {
    client: [prenom(CLIENT.nom), avatar(CLIENT.nom, rc, 'lg'), `Compte client de ${CLIENT.entreprise} (${CLIENT.compte}).`],
    chaf: [prenom(CHAF.nom), avatar(CHAF.nom, rc, 'lg'), `Vous suivez les clients ${CHAF.clients.join(' et ')}.`],
    agr: [AGENTS.map(a => prenom(a.nom)).join(', ').replace(/, ([^,]*)$/, ' et $1'), AGENTS.map(a => avatar(a.nom, rc)).join(''), "L'équipe de recrutement, chacun sur son domaine."],
    ed: [prenom(ED.nom), avatar(ED.nom, rc, 'lg'), 'Vous corrigez les mots clés extraits par les plateformes.'],
  }[S.role];
  const n = aTraiter(S.role);
  const phrase = n ? `${n} offre${n > 1 ? 's attendent' : ' attend'} votre action.` : 'Tout est à jour, rien ne vous attend pour le moment.';
  $('#banner').innerHTML = `<div class="who-row"><span class="who-row">${ident[1]}</span><div><b>Bonjour ${esc(ident[0])}</b><p>${esc(ident[2])} ${phrase}</p></div></div><span class="todo">${ROLES[S.role].long}</span>`;

  const list = visibles();
  if (S.sel !== 'new' && (!S.sel || !list.find(o => o.id === S.sel))) S.sel = (list.find(o => aFaire(o, S.role)) || list[0] || {}).id || null;
  const item = o => `<button class="offer ${S.sel === o.id ? 'sel' : ''}" data-sel="${o.id}" style="--owner:${ownerColor(o)}"><span class="t">${esc(o.titre)}</span><span class="m">${esc(o.entreprise)}, ${esc(o.id)}</span><span class="s">${owner(o) ? avatar(qui(owner(o), o).nom, ownerColor(o)) : avatar('✓', 'var(--good)')}${esc(etatOffre(o))}</span></button>`;
  const groups = [
    ['À traiter', list.filter(o => aFaire(o, S.role))],
    ['En cours chez un autre rôle', list.filter(o => !aFaire(o, S.role) && o.statut !== 'validee')],
    ['Clôturées', list.filter(o => o.statut === 'validee')],
  ].filter(g => g[1].length);
  $('#side').innerHTML = (S.role === 'client' ? `<button class="btn btn-new" data-act="nouvelle">Déposer une offre</button>` : '') +
    `<div class="side-title"><h3>${S.role === 'client' ? 'Mes offres' : 'Offres'}</h3></div>` +
    (groups.length ? groups.map(([t, os]) => `<div class="group"><p>${t} (${os.length})</p>${os.map(item).join('')}</div>`).join('') : '<p class="empty">Aucune offre pour ce rôle.</p>');
  $('#main').innerHTML = S.sel === 'new' ? vueNouvelle() : S.sel ? vueOffre(offre(S.sel)) : '<div class="panel"><p class="empty">Choisissez une offre dans la liste.</p></div>';
  $('#log').innerHTML = S.log.slice(0, 40).map(l => `<li style="--lc:${l.r && ROLES[l.r] ? ROLES[l.r].c : 'var(--ink-3)'}"><b>${esc(l.t)}</b>${l.d ? `<span>${esc(l.d)}</span>` : ''}${l.h ? `<time>${l.h}</time>` : ''}</li>`).join('');
  save();
}

function piste(o) {
  const i = ETAPES.findIndex(e => e[0] === o.statut);
  return `<ol class="track" aria-label="Avancement de l'offre">${ETAPES.map((e, j) => {
    const r = e[2] ? ROLES[e[2]] : null, c = r ? r.c : 'var(--good)';
    const cls = j < i ? 'done' : j === i ? 'cur' : '';
    const p = e[2] ? qui(e[2], o).court : 'Fin';
    return `<li class="${cls}" style="--o:${c}" ${j === i ? 'aria-current="step"' : ''}><span class="dot">${j < i ? '✓' : ''}</span>${e[1]}<span class="who">${esc(p.charAt(0).toUpperCase() + p.slice(1))}</span></li>`;
  }).join('')}</ol>`;
}
function entete(o) {
  return `<section class="panel"><div class="panel-head"><p class="ref">Offre ${esc(o.id)}${o.tour > 1 ? `, relancée ${o.tour - 1} fois` : ''}</p><h2>${esc(o.titre)}</h2></div>
  <dl class="facts">
    <div><dt>Entreprise</dt><dd>${esc(o.entreprise)}</dd></div>
    <div><dt>Domaine</dt><dd>${esc(o.domaine)}</dd></div>
    <div><dt>Agent de recrutement</dt><dd>${o.agent ? esc(o.agent) : 'Pas encore affecté'}</dd></div>
    <div><dt>Candidatures voulues</dt><dd>${o.nb}</dd></div>
    <div><dt>Date limite</dt><dd>${dateFr(o.limite)}${o.limiteDepassee ? ' <span class="status ko">dépassée</span>' : ''}</dd></div>
    <div><dt>Plateformes</dt><dd>${o.plats.length ? esc(o.plats.join(', ')) : 'Pas encore publiée'}</dd></div>
    <div style="grid-column:1/-1"><dt>Mots clés de la fiche</dt><dd>${o.mc.length ? `<span class="chips">${o.mc.map(k => `<span class="chip fiche">${esc(k)}${MOTS_CLES[k] ? ` (${MOTS_CLES[k].join(', ')})` : ''}</span>`).join('')}</span>` : 'À définir par le chargé d\'affaires'}</dd></div>
  </dl>${piste(o)}</section>`;
}
function action(titre, intro, corps, o) {
  const moi = qui(S.role, o);
  return `<section class="action"><div class="action-head">${avatar(moi.nom, ROLES[S.role].c, 'lg')}<small>À vous de jouer, ${esc(moi.court)}</small><h3>${titre}</h3>${intro ? `<p>${intro}</p>` : ''}</div><div class="action-body">${corps}</div></section>`;
}
function attente(o) {
  const e = etape(o.statut);
  let h = '';
  if (!e[2]) {
    const ret = o.cands.filter(c => /Retenue/.test(c.statut)).length;
    h = `<div class="waiting" style="--o:var(--good);--o-bg:var(--good-bg)"><span class="ico">✓</span><p><b>Recrutement terminé.</b> Le client a validé la liste : ${ret} candidature${ret > 1 ? 's' : ''} transmise${ret > 1 ? 's' : ''}. Chaque candidat a reçu un avis.</p></div>`;
  } else {
    const r = ROLES[e[2]], p = qui(e[2], o), P = p.court.charAt(0).toUpperCase() + p.court.slice(1);
    h = `<div class="waiting">${avatar(p.nom, r.c, 'lg')}<p><b>${esc(P)} s'en occupe.</b> ${esc(P)} (${r.long.toLowerCase()}) doit ${A_FAIRE[o.statut]}. Vous n'avez rien à faire sur cette offre pour l'instant.</p><button class="btn-quiet" data-role="${e[2]}">Voir l'écran de ${esc(p.court)}</button></div>`;
  }
  if (o.cands.length) h += `<section class="panel"><div class="panel-body"><h3 style="margin-bottom:14px">Candidatures (${o.cands.length})</h3>${tableCands(o, { statut: true })}</div></section>`;
  return h;
}
function meterCls(x) { return x >= 0.6 ? 'hi' : x >= 0.35 ? 'mid' : 'lo'; }
function tableCands(o, opt = {}) {
  const r = pertinents(o);
  const rows = o.cands.filter(c => !opt.filtre || opt.filtre(c)).map(c => {
    const sc = score(o, c);
    const stCls = /Retenue|Sélectionnée/.test(c.statut) ? 'ok' : /Non retenue|Écartée|Supprimée/.test(c.statut) ? 'ko' : '';
    return `<tr>${opt.check ? `<td><input type="checkbox" data-chk="${c.id}" ${c.garde !== false ? 'checked' : ''} aria-label="Garder ${esc(c.nom)}"></td>` : ''}
      <td><div class="person">${avatar(c.nom, 'var(--ink-2)', 'soft')}<div><div class="name">${esc(c.nom)}</div><div class="via">via ${esc(c.plat)}</div></div></div></td>
      <td class="cv"><span>${esc(c.aca)}</span><span>${esc(c.pro)}</span></td>
      <td><div class="chips">${c.mc.map(k => `<span class="chip ${r.has(k) ? 'hit' : ''}">${esc(k)}${opt.edit ? `<button data-rmkw="${c.id}|${esc(k)}" aria-label="Retirer ${esc(k)}">×</button>` : ''}</span>`).join('')}</div>
        ${opt.edit ? `<select class="add-kw" data-addkw-sel="${c.id}" aria-label="Ajouter un mot clé à ${esc(c.nom)}"><option value="">Ajouter un mot clé</option>${TOUS_MC.filter(k => !c.mc.includes(k) && !MOTS_CLES[k]).map(k => `<option>${esc(k)}</option>`).join('')}</select>` : ''}</td>
      <td><div class="score"><b>${pct(sc)}</b><span class="meter ${meterCls(sc)}"><i style="width:${sc * 100}%"></i></span></div></td>
      ${opt.statut ? `<td><span class="status ${stCls}">${esc(c.statut)}</span></td>` : ''}</tr>`;
  }).join('');
  return `<p class="legend"><span><span class="chip hit">vert</span> mot clé attendu par la fiche</span><span>Score = mots clés attendus trouvés / ${r.size} mots clés de la fiche</span></p>
  <div class="tbl-wrap"><table><thead><tr>${opt.check ? '<th><span class="sr">Garder</span></th>' : ''}<th>Candidat</th><th>Parcours</th><th>Mots clés</th><th>Score</th>${opt.statut ? '<th>Statut</th>' : ''}</tr></thead><tbody>${rows || `<tr><td colspan="6" class="empty">Aucune candidature pour l'instant.</td></tr>`}</tbody></table></div>`;
}

/* ---- vues par rôle ---- */
function vueNouvelle() {
  return action("Déposer une offre d'emploi", `Votre chargé d'affaires, ${esc(CHAF.nom)}, la retravaillera en fiche de poste avant publication.`,
  `<label for="f-titre">Intitulé du poste</label><input id="f-titre" placeholder="Par exemple : ingénieur·e logiciel embarqué">
  <div class="grid3"><div><label for="f-dom">Domaine</label><select id="f-dom">${DOMAINES.map(d => `<option>${d}</option>`).join('')}</select></div><div><label for="f-nb">Nombre de candidatures souhaitées</label><input id="f-nb" type="number" min="1" value="3"></div><div><label for="f-lim">Date limite de candidature</label><input id="f-lim" type="date" value="2027-02-01"></div></div>
  <label for="f-desc">Description du besoin</label><textarea id="f-desc" rows="4" placeholder="Missions, contexte de l'équipe, profil recherché"></textarea>
  <div class="actions"><button class="btn" data-act="deposer">Déposer l'offre</button><button class="btn-quiet" data-act="annuler">Annuler</button></div>`);
}
function vueOffre(o) {
  let h = entete(o);
  const r = S.role, st = o.statut;
  if (r === 'client' && st === 'proposee') {
    h += action('Décider de la liste proposée', "Décochez les candidatures que vous ne voulez pas. Vous pouvez valider toute la liste, la valider après suppression, ou la refuser : le processus est alors relancé.",
      `${tableCands(o, { check: true, filtre: c => c.statut === 'Proposée' })}
      <div class="actions"><button class="btn-ok" data-act="valider">Valider la liste</button><button class="btn-danger" data-act="refuser">Refuser la liste</button></div>`, o);
  } else if (r === 'chaf' && st === 'deposee') {
    h += action("Transformer l'offre en fiche de poste", `Besoin exprimé par le client : « ${esc(o.desc)} »`,
      `<label for="c-titre">Intitulé</label><input id="c-titre" value="${esc(o.titre)}">
      <div class="grid3"><div><label for="c-dom">Domaine</label><select id="c-dom">${DOMAINES.map(d => `<option ${d === o.domaine ? 'selected' : ''}>${d}</option>`).join('')}</select></div><div><label for="c-nb">Candidatures voulues</label><input id="c-nb" type="number" min="1" value="${o.nb}"></div><div><label for="c-lim">Date limite</label><input id="c-lim" type="date" value="${o.limite}"></div></div>
      <label>Mots clés de la fiche</label><p class="legend" style="margin-bottom:10px">Cocher un mot clé parent revient à attendre tous ses sous-mots clés.</p>
      <div class="kwtree">${Object.entries(MOTS_CLES).map(([p, cs]) => `<div class="kwgroup"><label class="parent"><input type="checkbox" data-kw="${esc(p)}" ${o.mc.includes(p) ? 'checked' : ''}><span>${esc(p)}</span></label>${cs.map(c => `<label class="child"><input type="checkbox" data-kw="${esc(c)}" ${o.mc.includes(c) || o.mc.includes(p) ? 'checked' : ''} ${o.mc.includes(p) ? 'disabled' : ''}><span>${esc(c)}</span></label>`).join('')}</div>`).join('')}</div>
      <p class="note">En créant la fiche, l'offre est affectée automatiquement à un agent de recrutement spécialisé dans le domaine choisi.</p>
      <div class="actions"><button class="btn" data-act="fiche">Créer la fiche de poste</button></div>`, o);
  } else if (r === 'chaf' && st === 'selection') {
    h += action('Envoyer la proposition au client', `L'agent ${esc(o.agent)} a retenu ces candidatures. Le client pourra les valider, en supprimer ou refuser la liste.`,
      `${tableCands(o, { filtre: c => c.statut === 'Sélectionnée' })}
      <div class="actions"><button class="btn" data-act="proposer">Envoyer la proposition</button></div>`, o);
  } else if (r === 'agr' && st === 'affectee') {
    h += action("Publier l'offre", 'Les candidats postulent en répondant au post depuis leur propre compte. Choisissez les plateformes.',
      `<div class="platforms">${['LinkedIn', 'Xing', 'Monster'].map(p => `<label><input type="checkbox" data-plat="${p}" checked>${p}</label>`).join('')}</div>
      <div class="actions"><button class="btn" data-act="publier">Publier le post</button></div>`, o);
  } else if (r === 'agr' && st === 'collecte') {
    const n = o.cands.length, fin = n >= o.nb || o.limiteDepassee;
    h += action('Collecter les candidatures', "Chaque jour, lancez l'extraction (payante) depuis les plateformes : vous récupérez les profils académiques et professionnels avec leurs mots clés, et le score est calculé automatiquement.",
      `<div class="counter"><b>${n}</b><span>candidature${n > 1 ? 's' : ''} sur ${o.nb} voulue${o.nb > 1 ? 's' : ''}</span></div>
      <div class="progress"><i style="width:${Math.min(100, n / o.nb * 100)}%"></i></div>
      <div class="actions"><button class="btn" data-act="extraire">Lancer l'extraction du jour</button><button class="btn-quiet" data-act="limite" ${o.limiteDepassee ? 'disabled' : ''}>Simuler le dépassement de la date limite</button><button class="btn-ok" data-act="cloturer" ${fin ? '' : 'disabled'}>Clôturer la collecte</button>${fin ? '' : '<span class="hint">Possible quand le nombre voulu est atteint ou la date limite dépassée.</span>'}</div>
      <div style="margin-top:22px">${tableCands(o)}</div>`, o);
  } else if (r === 'ed' && st === 'verif') {
    h += action('Corriger les mots clés extraits', "L'extraction automatique fait des erreurs. Retirez un mot clé faux avec ×, ajoutez un mot clé oublié avec la liste. Le score se recalcule tout de suite.",
      `${tableCands(o, { edit: true })}
      <div class="actions"><button class="btn" data-act="verifier">Valider les corrections</button></div>`, o);
  } else if (r === 'agr' && st === 'verifiee') {
    const seuil = o.seuil ?? 0.5, ok = o.cands.filter(c => score(o, c) >= seuil).length;
    h += action('Sélectionner les candidatures', "Fixez le score minimum. Les candidatures au-dessus du seuil partent chez le chargé d'affaires, les autres sont écartées.",
      `<div class="range-row"><label for="seuil" style="margin:0">Score minimum</label><input type="range" min="0" max="1" step="0.05" value="${seuil}" id="seuil"><span class="val" id="seuilv">${pct(seuil)}</span><span class="hint">${ok} candidature${ok > 1 ? 's' : ''} au-dessus du seuil</span></div>
      <div style="margin-top:18px">${tableCands(o)}</div>
      <div class="actions"><button class="btn" data-act="selectionner" ${ok ? '' : 'disabled'}>Transmettre la sélection</button></div>`, o);
  } else {
    h += attente(o);
  }
  return h;
}

/* ---------------- actions ---------------- */
function act(a, o) {
  switch (a) {
    case 'nouvelle': S.sel = 'new'; break;
    case 'annuler': S.sel = null; break;
    case 'deposer': {
      const titre = $('#f-titre').value.trim(); if (!titre) return toast('Indiquez un intitulé de poste');
      const id = 'O-' + (100 + S.offres.length + 1);
      S.offres.unshift({ id, titre, entreprise: CLIENT.entreprise, compte: CLIENT.compte, autorises: [], domaine: $('#f-dom').value, desc: $('#f-desc').value.trim() || '—', mc: [], nb: +$('#f-nb').value || 3, limite: $('#f-lim').value, statut: 'deposee', agent: null, plats: [], cands: [], tour: 1, limiteDepassee: false });
      S.sel = id; log(`${id} déposée par le client`, `Compte ${CLIENT.compte}, transmise à ${CHAF.nom}`, 'client'); toast('Offre déposée, Karim va la reprendre'); break;
    }
    case 'fiche': {
      o.titre = $('#c-titre').value.trim() || o.titre; o.domaine = $('#c-dom').value; o.nb = +$('#c-nb').value || o.nb; o.limite = $('#c-lim').value || o.limite;
      o.mc = [...document.querySelectorAll('[data-kw]:checked:not(:disabled)')].map(i => i.dataset.kw);
      if (!o.mc.length) return toast('Choisissez au moins un mot clé');
      const ag = AGENTS.find(a => a.domaines.includes(o.domaine)) || AGENTS[0];
      o.agent = ag.nom; o.statut = 'affectee';
      log(`${o.id} : fiche de poste créée par ${CHAF.nom}`, `Mots clés : ${o.mc.join(', ')}. Offre affectée automatiquement à ${ag.nom}`); toast(`Fiche créée, offre affectée à ${ag.nom}`); break;
    }
    case 'publier': {
      o.plats = [...document.querySelectorAll('[data-plat]:checked')].map(i => i.dataset.plat);
      if (!o.plats.length) return toast('Choisissez au moins une plateforme');
      o.statut = 'collecte'; log(`${o.id} publiée par ${o.agent}`, `Post sur ${o.plats.join(', ')}`); toast('Post publié'); break;
    }
    case 'extraire': {
      const dispo = VIVIER.filter(v => !o.cands.some(c => c.nom === v.nom) && o.plats.includes(v.plat));
      const pris = dispo.sort((a, b) => score(o, { mc: b.mc }) - score(o, { mc: a.mc }) + (Math.random() - .5)).slice(0, 2);
      if (!pris.length) return toast('Plus aucun nouveau candidat sur ces plateformes');
      pris.forEach(v => o.cands.push(cand(v, 'Extraite')));
      log(`${o.id} : extraction du jour`, `${pris.length} candidature(s) importée(s) : ${pris.map(p => p.nom).join(', ')}`); toast(`${pris.length} candidature(s) extraite(s)`); break;
    }
    case 'limite': o.limiteDepassee = true; log(`${o.id} : date limite dépassée`); break;
    case 'cloturer': o.statut = 'verif'; log(`${o.id} : collecte clôturée`, `${o.cands.length} candidatures transmises à l'Expert Domaine`); toast('Envoyé à l\'Expert Domaine'); break;
    case 'verifier': o.cands.forEach(c => c.statut = 'Vérifiée'); o.statut = 'verifiee'; log(`${o.id} : mots clés vérifiés par ${ED.nom}`, 'Scores recalculés'); toast('Corrections validées'); break;
    case 'selectionner': {
      const seuil = o.seuil ?? 0.5;
      o.cands.forEach(c => c.statut = score(o, c) >= seuil ? 'Sélectionnée' : 'Écartée (score insuffisant)');
      o.statut = 'selection';
      const n = o.cands.filter(c => c.statut === 'Sélectionnée').length;
      log(`${o.id} : ${n} candidature(s) sélectionnée(s) par ${o.agent}`, `Score minimum ${pct(seuil)}, transmises au chargé d'affaires`); toast('Sélection transmise au chargé d\'affaires'); break;
    }
    case 'proposer': o.cands.forEach(c => { if (c.statut === 'Sélectionnée') { c.statut = 'Proposée'; c.garde = true; } }); o.statut = 'proposee'; log(`${o.id} : proposition envoyée au client`, `par ${CHAF.nom}`); toast(`Proposition envoyée à ${qui('client', o).court}`); break;
    case 'valider': {
      const props = o.cands.filter(c => c.statut === 'Proposée'); const gardes = props.filter(c => c.garde !== false);
      if (!gardes.length) return toast('Aucune candidature cochée : utilisez « Refuser la liste »');
      props.forEach(c => c.statut = c.garde !== false ? 'Retenue (transmise)' : 'Supprimée par le client');
      o.cands.forEach(c => { if (!/Retenue|Supprimée/.test(c.statut)) c.statut = 'Non retenue'; });
      o.statut = 'validee';
      const partiel = gardes.length < props.length;
      log(`${o.id} : liste ${partiel ? 'validée après suppression' : 'validée en entier'} par le client`, `${gardes.length} retenue(s)`);
      o.cands.forEach(c => log(`Avis envoyé à ${c.nom}`, /Retenue/.test(c.statut) ? '« Candidature transmise au client »' : '« Candidature non retenue »', 'sys'));
      toast(partiel ? 'Liste validée après suppression' : 'Liste validée'); break;
    }
    case 'refuser': {
      o.tour++; o.cands = []; o.statut = 'affectee'; o.limiteDepassee = false;
      log(`${o.id} : liste refusée par le client`, `Processus relancé (tour ${o.tour}) : ${o.agent} doit republier l'offre`); toast('Liste refusée : processus relancé'); break;
    }
  }
  render();
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-role],[data-sel],[data-act],[data-rmkw]');
  if (!t) return;
  if (t.dataset.role) {
    const keep = t.closest('.waiting') && S.sel;
    S.role = t.dataset.role;
    const todo = visibles().find(o => aFaire(o, S.role));
    S.sel = keep || (todo ? todo.id : null);
    render(); return;
  }
  if (t.dataset.sel) { S.sel = t.dataset.sel; render(); return; }
  if (t.dataset.rmkw) { const [cid, k] = t.dataset.rmkw.split('|'); const o = offre(S.sel); const c = o.cands.find(c => c.id === cid); c.mc = c.mc.filter(x => x !== k); log(`${o.id} : ${ED.nom} retire « ${k} »`, `chez ${c.nom}`); render(); return; }
  if (t.dataset.act) act(t.dataset.act, offre(S.sel));
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.kw && MOTS_CLES[t.dataset.kw]) t.closest('.kwgroup').querySelectorAll('.child input').forEach(i => { i.checked = t.checked; i.disabled = t.checked; });
  if (t.dataset.addkwSel !== undefined && t.value) { const o = offre(S.sel); const c = o.cands.find(c => c.id === t.dataset.addkwSel); c.mc.push(t.value); log(`${o.id} : ${ED.nom} ajoute « ${t.value} »`, `chez ${c.nom}`); render(); }
  if (t.dataset.chk) {
    const o = offre(S.sel); o.cands.find(c => c.id === t.dataset.chk).garde = t.checked; save();
    const props = o.cands.filter(c => c.statut === 'Proposée'), n = props.filter(c => c.garde !== false).length;
    const b = document.querySelector('[data-act=valider]'); if (b) b.textContent = n === props.length ? 'Valider la liste' : `Valider après suppression (${n}/${props.length})`;
  }
});
document.addEventListener('input', e => {
  if (e.target.id === 'seuil') { const o = offre(S.sel); o.seuil = +e.target.value; $('#seuilv').textContent = pct(o.seuil); }
});
document.addEventListener('change', e => { if (e.target.id === 'seuil') render(); });
$('#reset').onclick = () => { S = seed(); render(); toast('Données de démo réinitialisées'); };
render();
