const STORAGE_KEY = 'questlog_save_v1';
const SYNC_CONFIG_KEY = 'questlog_gist_config_v1';
const GIST_FILENAME = 'questlog-save.json';

const PERKS_CATALOG = [
  // --- Début & Volume de quêtes ---
  { id: 'start', name: '☕ Caféine IV', desc: '+10% d’efficacité tant que la tasse est chaude.', check: (s) => s.level >= 1 },
  { id: 'first_blood', name: '✅ Syndrome de la case cochée', desc: 'Ressent une poussée de dopamine à chaque validation.', check: (s) => s.completedCount >= 3 },
  { id: 'warm_up', name: '🔥 Machine lancée', desc: '10 quêtes accomplies : l’inertie est vaincue.', check: (s) => s.completedCount >= 10 },
  { id: 'grinder', name: '⚙️ Stakhanoviste du Dimanche', desc: '25 quêtes accomplies : les to-do lists tremblent en ta présence.', check: (s) => s.completedCount >= 25 },
  { id: 'centurion', name: '🏛️ Centurion de la Productivité', desc: '100 quêtes accomplies : tu as officiellement vaincu la flemme.', check: (s) => s.completedCount >= 100 },

  // --- Force (Sport) ---
  { id: 'gym_rat', name: '💪 Souleveur de courses', desc: 'Porte tous les sacs de supermarché en un seul voyage.', check: (s) => s.stats.str >= 3 },
  { id: 'spartan', name: '🛡️ Métabolisme de Sparte', desc: 'Les escaliers en panne ne sont plus un obstacle, mais un échauffement.', check: (s) => s.stats.str >= 7 },
  { id: 'hercules', name: '⚡ Demi-Dieu de la Fonte', desc: 'Ton ombre a des abdominaux.', check: (s) => s.stats.str >= 15 },
  { id: 'ZyZZ', name: '🔱 ZyZZ', desc: 'Héros originel de la discipline sportive.', check: (s) => s.stats.str >= 30 },

  // --- Tech (Code / Tech) ---
  { id: 'hacker', name: '⌨️ Maître du Ctrl+C / Ctrl+V', desc: 'Résout 80 % des bugs en lisant la documentation.', check: (s) => s.stats.tech >= 3 },
  { id: 'root_access', name: '🐧 Sudo Make Me a Sandwich', desc: 'Parle couramment le terminal et méprise les interfaces graphiques.', check: (s) => s.stats.tech >= 7 },
  { id: 'architect', name: '🧬 Architecte de la Matrice', desc: 'Peut débugger un script rien qu’en le fixant du regard.', check: (s) => s.stats.tech >= 15 },
  { id: 'demiurge', name: '🙏 Démiurge Informacosmique', desc: 'Être unique doué de l’ubiquité par ses VM mentales.', check: (s) => s.stats.tech >= 30 },

  // --- Intelligence (Études) ---
  { id: 'big_brain', name: '🧠 Cerveau Galaxie', desc: 'Comprend enfin ses propres notes de cours.', check: (s) => s.stats.int >= 3 },
  { id: 'polymath', name: '📚 Érudit Nocturne', desc: 'Retient des concepts complexes sans ouvrir trois onglets Wikipédia.', check: (s) => s.stats.int >= 7 },
  { id: 'omniscient', name: '🔮 Oracle Académique', desc: 'A déjà lu la bibliographie avant même le début du cours.', check: (s) => s.stats.int >= 15 },
  { id: 'battant', name: '📈 Dunning VS Kruger', desc: 'A battu la courbe, sait qu’il ne sait rien.', check: (s) => s.stats.int >= 30 },

  // --- Discipline (Général & Logistique) ---
  { id: 'iron_will', name: '🛡️ Procrastination vaincue', desc: 'A fait aujourd’hui ce qui pouvait attendre demain.', check: (s) => s.stats.disc >= 4 },
  { id: 'quartermaster', name: '📦 Maître de la Logistique', desc: 'Aucune facture, aucun papier administratif ne lui échappe.', check: (s) => s.stats.disc >= 8 },
  { id: 'stoic', name: '🗿 Empereur Stoïcien', desc: 'Reste imperturbable face aux imprévus de dernière minute.', check: (s) => s.stats.disc >= 15 },
  { id: 'goggins', name: '🏃 David Goggins', desc: 'Sait que le chemin difficile est souvent celui à emprunter.', check: (s) => s.stats.disc >= 30 },

  // --- Économie & Pièces d'Or ---
  { id: 'saver', name: '🪙 Écureuil Prévoyant', desc: 'Possède au moins 200 PO en réserve sans tout dépenser.', check: (s) => s.gold >= 200 },
  { id: 'dragon_hoard', name: '🐉 Trésor de Smaug', desc: 'Dort sur un matelas de 1 000 Pièces d’Or.', check: (s) => s.gold >= 1000 },

  // --- Polyvalence (Build équilibré) ---
  { id: 'renaissance', name: '⚜️ Homme de la Renaissance', desc: 'Toutes les statistiques (FOR, INT, TECH, DISC) sont >= 4.', check: (s) => s.stats.str >= 4 && s.stats.int >= 4 && s.stats.tech >= 4 && s.stats.disc >= 4 },
  { id: 'apex', name: '🧬 Spec-Ops Polyvalent', desc: 'Toutes les statistiques sont >= 10 : opérationnel sur tous les terrains.', check: (s) => s.stats.str >= 10 && s.stats.int >= 10 && s.stats.tech >= 10 && s.stats.disc >= 10 },

  // --- Karma (Bien & Mal) ---
  { id: 'saint', name: '😇 Parangon de Vertu', desc: 'Karma Global >= +30 : même ton réveil te respecte.', check: (s) => s.globalKarma >= 30 },
  { id: 'archangel', name: '✨ Avatar de la Discipline', desc: 'Karma Global >= +100 : une régularité quasi surnaturelle.', check: (s) => s.globalKarma >= 100 },
  { id: 'demon', name: '😈 Seigneur du Chaos', desc: 'Karma Global <= -30 : "Je le ferai demain" est ta devise officielle.', check: (s) => s.globalKarma <= -30 },
  { id: 'abyss', name: '💀 Ambassadeur de la Flemme', desc: 'Karma Global <= -100 : les tâches journalières sont purement décoratives.', check: (s) => s.globalKarma <= -100 },

  // --- Paliers de Niveau ---
  { id: 'giga_chad', name: '🗿 Charisme d’Armoire à Glace', desc: 'Les portes s’ouvrent toutes seules sur ton passage (Niveau 6).', check: (s) => s.level >= 6 },
  { id: 'legend', name: '👑 Boss Final de l’Agenda', desc: 'Même les imprévus demandent rendez-vous (Niveau 10).', check: (s) => s.level >= 10 },
  { id: 'mythic', name: '🌌 Entité Mythique', desc: 'Niveau 20 atteint : le temps s’adapte à ton emploi du temps.', check: (s) => s.level >= 20 },
  { id: 'immortal', name: '♾️ Légende Vivante', desc: 'Niveau 30 atteint : tu as plié le jeu.', check: (s) => s.level >= 30 },
  { id: 'mari', name: '💍 Homme à marier', desc: 'Niveau 50 atteint : tu es la perle rare du marché du dating, sais ce que tu vaux.', check: (s) => s.level >= 50 },

  // --- Compteurs de sobriété (génériques) ---
  {
    id: 'streak_7d',
    name: '🔥 Première Semaine Propre',
    desc: 'Au moins 7 jours tenus sur un compteur de sobriété.',
    check: (s) => (s.trackers || []).some(t => getElapsedDetails(t.startDate).days >= 7)
  },
  {
    id: 'streak_30d',
    name: '🫁 Souffle d’Acier',
    desc: 'Plus de 30 jours sans craquer sur un défi de sobriété.',
    check: (s) => (s.trackers || []).some(t => getElapsedDetails(t.startDate).days >= 30)
  }
];

const MILESTONE_PRESETS = {
  empty: [],
  smoking: [
    { days: 1, label: 'Monoxyde de carbone éliminé du sang' },
    { days: 3, label: 'Nicotine évacuée, odorat et goût en hausse' },
    { days: 14, label: 'Circulation sanguine et souffle améliorés' },
    { days: 30, label: 'Toux et fatigue diminuées, peau plus nette' },
    { days: 90, label: 'Capacité pulmonaire +10 à +30 %' }
  ],
  dopamine: [
    { days: 1, label: 'Rupture du réflexe automatique' },
    { days: 7, label: 'Clarté mentale et baisse de la fatigue cognitive' },
    { days: 14, label: 'Regain de motivation et concentration accrue' },
    { days: 30, label: 'Recalibrage progressif des récepteurs de dopamine' },
    { days: 90, label: 'Réinitialisation complète des habitudes neuronales' }
  ],
  sugar: [
    { days: 3, label: 'Fin des pics de glycémie et coups de barre' },
    { days: 14, label: 'Énergie stable toute la journée' },
    { days: 30, label: 'Peau plus nette et inflammation réduite' }
  ]
};

function getTodayStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const defaultState = {
  lastModified: 0,
  level: 1,
  xp: 0,
  gold: 25,
  globalKarma: 0,
  lastDailyDate: getTodayStr(),
  completedCount: 0,
  stats: { str: 1, int: 1, tech: 1, disc: 1 },
  dailies: [
    { id: 201, title: 'Boire 1,5 L d’eau', weight: 5, completedToday: false },
    { id: 202, title: '30 min de travail profond sans distraction', weight: 10, completedToday: false }
  ],
  quests: [
    { id: 1, title: 'Configurer la synchro GitHub Gist', category: 'Code / Tech', xp: 35, repeatable: false }
  ],
  rewards: [
    { id: 101, title: '☕ Pause café / thé sans culpabilité', cost: 25 },
    { id: 102, title: '🎮 1h de jeu vidéo ou série', cost: 75 },
    { id: 103, title: '🍕 Repas plaisir au choix', cost: 150 }
  ],
  trackers: []
};

let state = loadState();
let syncConfig = loadSyncConfig();
let pushTimeout = null;

function loadSyncConfig() {
  try {
    return JSON.parse(localStorage.getItem(SYNC_CONFIG_KEY)) || { gistId: '', token: '' };
  } catch {
    return { gistId: '', token: '' };
  }
}

function saveSyncConfig(gistId, token) {
  syncConfig = { gistId: gistId.trim(), token: token.trim() };
  localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(syncConfig));
}

function setSyncStatus(text, color = 'var(--text-muted)') {
  const el = document.getElementById('sync-status');
  if (el) {
    el.textContent = text;
    el.style.color = color;
  }
}

function normalizeState(rawObj) {
  return {
    ...structuredClone(defaultState),
    ...rawObj,
    lastModified: typeof rawObj.lastModified === 'number' ? rawObj.lastModified : 0,
    globalKarma: typeof rawObj.globalKarma === 'number' ? rawObj.globalKarma : 0,
    lastDailyDate: rawObj.lastDailyDate || getTodayStr(),
    dailies: Array.isArray(rawObj.dailies) ? rawObj.dailies : structuredClone(defaultState.dailies),
    stats: { ...defaultState.stats, ...(rawObj.stats || {}) },
    rewards: rawObj.rewards || structuredClone(defaultState.rewards),
    trackers: Array.isArray(rawObj.trackers) ? rawObj.trackers : structuredClone(defaultState.trackers)
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    return normalizeState(JSON.parse(raw));
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState(skipCloudPush = false, isReset = false) {
  if (!skipCloudPush) {
    state.lastModified = isReset ? 0 : Date.now();
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

  if (!skipCloudPush && !isReset && syncConfig.gistId && syncConfig.token) {
    scheduleCloudPush();
  }
}

// --- Synchronisation GitHub Gist (Pull & Push) ---
function scheduleCloudPush() {
  setSyncStatus('Enregistrement cloud...', 'var(--gold)');
  clearTimeout(pushTimeout);
  pushTimeout = setTimeout(() => {
    pushToGist();
  }, 1500);
}

async function pushToGist() {
  if (!syncConfig.gistId || !syncConfig.token) return;
  try {
    const res = await fetch(`https://api.github.com/gists/${syncConfig.gistId}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${syncConfig.token}`,
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(state, null, 2)
          }
        }
      })
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setSyncStatus(`Synchronisé (${timeStr})`, 'var(--xp-bar)');
  } catch (err) {
    console.error('Erreur Push Gist:', err);
    setSyncStatus('Hors ligne (sauvegarde locale active)', 'var(--danger)');
  }
}

async function pullFromGist(manual = false) {
  if (!syncConfig.gistId || !syncConfig.token) return;
  setSyncStatus('Vérification cloud...', 'var(--accent)');

  try {
    const res = await fetch(`https://api.github.com/gists/${syncConfig.gistId}?t=${Date.now()}`, {
      headers: {
        'Authorization': `Bearer ${syncConfig.token}`,
        'Accept': 'application/vnd.github+json'
      }
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const fileObj = data.files && data.files[GIST_FILENAME];

    if (!fileObj || !fileObj.content) {
      throw new Error(`Fichier ${GIST_FILENAME} introuvable dans le Gist`);
    }

    const remoteRaw = JSON.parse(fileObj.content);
    const isRemoteEmpty = !remoteRaw || Object.keys(remoteRaw).length === 0;

    if (isRemoteEmpty) {
      await pushToGist();
      if (manual) showToast('Gist initialisé avec ta sauvegarde locale !');
      return;
    }

    const remoteState = normalizeState(remoteRaw);
    const isLocalFresh = state.level === 1 && state.completedCount === 0 && state.xp === 0;
    const isRemoteProgressed = remoteState.level > 1 || remoteState.completedCount > 0 || remoteState.xp > 0;

    if (remoteState.lastModified > state.lastModified || (isLocalFresh && isRemoteProgressed)) {
      state = remoteState;
      saveState(true);
      render();
      if (manual) showToast('Progression récupérée depuis le cloud !');
    } else if (state.lastModified > remoteState.lastModified && !isLocalFresh) {
      await pushToGist();
      if (manual) showToast('Modifications locales envoyées vers le cloud !');
    } else if (manual) {
      showToast('Déjà à jour avec le cloud.');
    }

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setSyncStatus(`Synchronisé (${timeStr})`, 'var(--xp-bar)');
  } catch (err) {
    console.error('Erreur Pull Gist:', err);
    setSyncStatus('Échec synchro (vérifie ID/Token ou réseau)', 'var(--danger)');
    if (manual) showToast('Erreur de connexion au Gist GitHub.');
  }
}

// --- Compteurs de sobriété ---
function getElapsedDetails(isoDateStr) {
  const start = new Date(isoDateStr).getTime();
  const diffMs = Math.max(0, Date.now() - start);
  const totalMinutes = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  const exactDays = diffMs / (1000 * 60 * 60 * 24);
  return { days, hours, minutes, exactDays };
}

function renderTrackers() {
  const container = document.getElementById('trackers-container');
  if (!container) return;
  container.innerHTML = '';

  if (state.trackers.length === 0) {
    container.innerHTML = `<div class="empty-state">Aucun compteur actif. Crée ton premier défi de sobriété ci-dessus !</div>`;
    return;
  }

  state.trackers.forEach(tracker => {
    const { days, hours, minutes, exactDays } = getElapsedDetails(tracker.startDate);
    const savedMoney = (exactDays * (tracker.dailyCost || 0)).toFixed(2);
    const milestones = (tracker.milestones || []).sort((a, b) => a.days - b.days);

    const milestonesHtml = milestones.map((m, idx) => {
      const unlocked = days >= m.days;
      return `
        <div class="milestone-item ${unlocked ? 'unlocked' : ''}">
          <span>${unlocked ? '✅' : '🔒'} <strong>J+${m.days}</strong> : ${escapeHtml(m.label)}</span>
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <strong>${unlocked ? 'Débloqué' : `J-${m.days - days}`}</strong>
            <button class="btn-delete" data-del-ms="${tracker.id}:${idx}" title="Supprimer ce palier" style="padding:0 0.3rem;">✕</button>
          </div>
        </div>
      `;
    }).join('');

    const card = document.createElement('div');
    card.className = 'tracker-card';
    card.innerHTML = `
      <div class="tracker-top">
        <div>
          <h3>${escapeHtml(tracker.title)}</h3>
          <div class="tracker-timer">${days}j ${hours}h ${minutes}m</div>
          <div class="tracker-sub">Depuis le ${new Date(tracker.startDate).toLocaleDateString('fr-FR')}</div>
        </div>
        ${tracker.dailyCost > 0 ? `<div class="tracker-savings">💶 ${savedMoney} € économisés</div>` : ''}
      </div>

      <div class="milestones-list">
        ${milestonesHtml || '<span class="tracker-sub">Aucun bénéfice défini. Ajoute tes propres paliers ci-dessous :</span>'}
        <form class="add-milestone-form" data-add-ms="${tracker.id}">
          <input type="number" name="msDays" placeholder="Jours" min="1" required>
          <input type="text" name="msLabel" placeholder="Bénéfice attendu (ex: Meilleur sommeil)" required>
          <button type="submit" class="btn-secondary">+ Palier</button>
        </form>
      </div>

      <div class="tracker-footer">
        <button class="btn-secondary" data-relapse="${tracker.id}">↻ Rechute (RAZ)</button>
        <button class="btn-delete" data-del-tracker="${tracker.id}" title="Supprimer ce compteur">✕</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// --- Vérification du changement de jour & Bilan de Karma ---
function checkDailyRollover() {
  const today = getTodayStr();
  if (state.lastDailyDate === today) return;

  const lastDate = new Date(state.lastDailyDate + 'T00:00:00');
  const currentDate = new Date(today + 'T00:00:00');
  const diffDays = Math.max(1, Math.round((currentDate - lastDate) / (1000 * 60 * 60 * 24)));

  let missedPenalty = 0;
  state.dailies.forEach(d => {
    if (!d.completedToday) {
      missedPenalty += d.weight;
    }
    d.completedToday = false;
  });

  if (diffDays > 1 && state.dailies.length > 0) {
    const fullDayTotal = state.dailies.reduce((sum, d) => sum + d.weight, 0);
    missedPenalty += fullDayTotal * (diffDays - 1);
  }

  state.globalKarma -= missedPenalty;
  state.lastDailyDate = today;
  saveState();

  if (missedPenalty > 0) {
    setTimeout(() => {
      showToast(`🌅 Nouveau jour ! Tâches manquées : -${missedPenalty} Karma Global.`);
    }, 500);
  }
}

function getDailyKarmaScore() {
  return state.dailies.reduce((acc, d) => {
    return acc + (d.completedToday ? d.weight : -d.weight);
  }, 0);
}

function getAlignmentTitle(karma) {
  if (karma >= 40) return 'Parangon';
  if (karma >= 15) return 'Vertueux';
  if (karma > 0) return 'Bienveillant';
  if (karma === 0) return 'Neutre';
  if (karma > -15) return 'Négligent';
  if (karma > -40) return 'Corrompu';
  return 'Chaotique';
}

function getXpForNextLevel(level) {
  return Math.floor(100 * Math.pow(1.25, level - 1));
}

function getRankTitle(level) {
  if (level < 3) return 'Novice';
  if (level < 6) return 'Apprenti';
  if (level < 10) return 'Opérateur';
  if (level < 15) return 'Vétéran';
  return 'Légende';
}

// --- Mise à jour visuelle de l'Avatar SVG ---
function updateAvatarVisuals() {
  const muscleFactor = Math.min(12, Math.floor((state.level - 1) * 1.2 + (state.stats.str - 1) * 1.5));

  const torsoW = 32 + muscleFactor * 1.4;
  const torsoX = 60 - torsoW / 2;
  const torsoEl = document.getElementById('hero-torso');
  torsoEl.setAttribute('width', torsoW);
  torsoEl.setAttribute('x', torsoX);

  const armW = 9 + muscleFactor * 0.7;
  const armLeft = document.getElementById('arm-left');
  const armRight = document.getElementById('arm-right');
  armLeft.setAttribute('width', armW);
  armLeft.setAttribute('x', torsoX - armW - 2);
  armRight.setAttribute('width', armW);
  armRight.setAttribute('x', torsoX + torsoW + 2);

  const labelEl = document.getElementById('physique-label');
  if (muscleFactor < 2) labelEl.textContent = 'Gabarit : Crevette';
  else if (muscleFactor < 5) labelEl.textContent = 'Gabarit : Sec & Nerveux';
  else if (muscleFactor < 8) labelEl.textContent = 'Gabarit : Athlète';
  else if (muscleFactor < 11) labelEl.textContent = 'Gabarit : Armoire Normande';
  else labelEl.textContent = 'Gabarit : Titan Olympien';

  document.getElementById('hero-headband').setAttribute('opacity', state.level >= 3 ? '1' : '0');
  document.getElementById('hero-crown').setAttribute('opacity', state.level >= 10 ? '1' : '0');

  const effectiveKarma = state.globalKarma + getDailyKarmaScore();
  const auraEl = document.getElementById('hero-aura');
  const haloEl = document.getElementById('hero-halo');
  const hornsEl = document.getElementById('hero-horns');
  const browsEl = document.getElementById('hero-evil-brows');
  const mouthEl = document.getElementById('hero-mouth');

  if (effectiveKarma >= 15) {
    haloEl.setAttribute('opacity', '1');
    hornsEl.setAttribute('opacity', '0');
    browsEl.setAttribute('opacity', '0');
    mouthEl.setAttribute('d', 'M 54 33 Q 60 39 66 33');
    auraEl.setAttribute('stroke', '#38bdf8');
    auraEl.setAttribute('opacity', '0.85');
  } else if (effectiveKarma <= -15) {
    haloEl.setAttribute('opacity', '0');
    hornsEl.setAttribute('opacity', '1');
    browsEl.setAttribute('opacity', '1');
    mouthEl.setAttribute('d', 'M 55 36 Q 60 32 65 36');
    auraEl.setAttribute('stroke', '#ef4444');
    auraEl.setAttribute('opacity', '0.85');
  } else {
    haloEl.setAttribute('opacity', '0');
    hornsEl.setAttribute('opacity', '0');
    browsEl.setAttribute('opacity', '0');
    mouthEl.setAttribute('d', 'M 55 34 Q 60 37 65 34');
    auraEl.setAttribute('stroke', '#10b981');
    auraEl.setAttribute('opacity', state.level >= 6 ? '0.8' : '0');
  }
}

function renderKarma() {
  const dailyKarma = getDailyKarmaScore();
  const maxDailyPossible = Math.max(10, state.dailies.reduce((sum, d) => sum + d.weight, 0));

  const globalBadge = document.getElementById('karma-global-badge');
  const globalValEl = document.getElementById('global-karma');
  globalValEl.textContent = state.globalKarma > 0 ? `+${state.globalKarma}` : state.globalKarma;

  globalBadge.classList.remove('positive', 'negative');
  if (state.globalKarma > 0) globalBadge.classList.add('positive');
  else if (state.globalKarma < 0) globalBadge.classList.add('negative');

  const dailyValEl = document.getElementById('daily-karma-val');
  dailyValEl.textContent = dailyKarma > 0 ? `+${dailyKarma}` : dailyKarma;
  document.getElementById('alignment-title').textContent = getAlignmentTitle(dailyKarma);

  const evilBar = document.getElementById('karma-bar-evil');
  const goodBar = document.getElementById('karma-bar-good');

  if (dailyKarma < 0) {
    const pct = Math.min(100, (Math.abs(dailyKarma) / maxDailyPossible) * 100);
    evilBar.style.width = `${pct}%`;
    goodBar.style.width = '0%';
  } else if (dailyKarma > 0) {
    const pct = Math.min(100, (dailyKarma / maxDailyPossible) * 100);
    goodBar.style.width = `${pct}%`;
    evilBar.style.width = '0%';
  } else {
    evilBar.style.width = '0%';
    goodBar.style.width = '0%';
  }
}

function toggleDaily(id) {
  const daily = state.dailies.find(d => d.id === id);
  if (!daily) return;

  daily.completedToday = !daily.completedToday;

  if (daily.completedToday) {
    state.globalKarma += daily.weight;
    state.xp += Math.round(daily.weight * 1.5);
    state.gold += daily.weight;
    checkLevelUp();
    showToast(`😇 +${daily.weight} Karma, +${Math.round(daily.weight * 1.5)} XP !`);
  } else {
    state.globalKarma -= daily.weight;
    state.xp = Math.max(0, state.xp - Math.round(daily.weight * 1.5));
    state.gold = Math.max(0, state.gold - daily.weight);
  }

  saveState();
  render();
}

function checkLevelUp() {
  let leveledUp = false;
  let required = getXpForNextLevel(state.level);
  while (state.xp >= required) {
    state.xp -= required;
    state.level += 1;
    leveledUp = true;
    required = getXpForNextLevel(state.level);
  }
  if (leveledUp) {
    showToast(`🎉 NIVEAU ${state.level} ! Ton avatar prend du muscle !`);
  }
}

function completeQuest(id) {
  const index = state.quests.findIndex(q => q.id === id);
  if (index === -1) return;

  const quest = state.quests[index];
  if (!quest.repeatable) {
    state.quests.splice(index, 1);
  }

  const goldEarned = Math.round(quest.xp * 0.7);
  state.xp += quest.xp;
  state.gold += goldEarned;
  state.completedCount += 1;

  if (quest.category === 'Sport') state.stats.str += 1;
  else if (quest.category === 'Études') state.stats.int += 1;
  else if (quest.category === 'Code / Tech') state.stats.tech += 1;
  else state.stats.disc += 1;

  checkLevelUp();
  saveState();
  render();
  showToast(`+${quest.xp} XP & +${goldEarned} PO gagnés !`);
}

function render() {
  checkDailyRollover();

  const requiredXp = getXpForNextLevel(state.level);
  const progressPercent = Math.min(100, (state.xp / requiredXp) * 100);

  document.getElementById('player-level').textContent = state.level;
  document.getElementById('player-rank').textContent = getRankTitle(state.level);
  document.getElementById('player-gold').textContent = state.gold;
  document.getElementById('quests-completed').textContent = state.completedCount;
  document.getElementById('current-xp').textContent = state.xp;
  document.getElementById('next-level-xp').textContent = requiredXp;
  document.getElementById('xp-bar').style.width = `${progressPercent}%`;

  document.getElementById('stat-str').textContent = state.stats.str;
  document.getElementById('stat-int').textContent = state.stats.int;
  document.getElementById('stat-tech').textContent = state.stats.tech;
  document.getElementById('stat-disc').textContent = state.stats.disc;

  renderKarma();
  updateAvatarVisuals();
  renderPerks();
  renderDailies();
  renderQuests();
  renderTrackers();
  renderRewards();
}

function renderDailies() {
  const listEl = document.getElementById('daily-list');
  listEl.innerHTML = '';

  const doneCount = state.dailies.filter(d => d.completedToday).length;
  document.getElementById('daily-progress-text').textContent = `${doneCount} / ${state.dailies.length} accomplies`;

  if (state.dailies.length === 0) {
    listEl.innerHTML = `<li class="empty-state">Aucune tâche journalière configurée. Ajoutes-en une ci-dessus !</li>`;
    return;
  }

  state.dailies.forEach(daily => {
    const li = document.createElement('li');
    li.className = `quest-item ${daily.completedToday ? 'daily-done' : ''}`;
    li.innerHTML = `
      <label class="daily-left">
        <input type="checkbox" class="daily-checkbox" data-toggle-daily="${daily.id}" ${daily.completedToday ? 'checked' : ''}>
        <div class="quest-info">
          <span class="quest-title">${escapeHtml(daily.title)}</span>
          <div class="quest-meta">
            ${daily.completedToday
              ? `<span class="tag tag-karma-good">😇 +${daily.weight} Karma validé</span>`
              : `<span class="tag tag-karma-evil">😈 -${daily.weight} Karma si non fait</span>`
            }
            <span class="tag tag-xp">+${Math.round(daily.weight * 1.5)} XP</span>
          </div>
        </div>
      </label>
      <div class="quest-actions">
        <button class="btn-delete" data-del-daily="${daily.id}" title="Supprimer cette habitude">✕</button>
      </div>
    `;
    listEl.appendChild(li);
  });
}

function renderPerks() {
  const container = document.getElementById('perks-list');
  container.innerHTML = '';
  PERKS_CATALOG.forEach(perk => {
    if (perk.check(state)) {
      const span = document.createElement('span');
      span.className = 'perk-badge';
      span.textContent = perk.name;
      span.title = perk.desc;
      container.appendChild(span);
    }
  });
}

function renderQuests() {
  const filter = document.getElementById('filter-category').value;
  const listEl = document.getElementById('quest-list');
  listEl.innerHTML = '';

  const filtered = filter === 'ALL' ? state.quests : state.quests.filter(q => q.category === filter);
  if (filtered.length === 0) {
    listEl.innerHTML = `<li class="empty-state">Aucune quête active dans cette catégorie.</li>`;
    return;
  }

  filtered.forEach(quest => {
    const goldReward = Math.round(quest.xp * 0.7);
    const li = document.createElement('li');
    li.className = 'quest-item';
    li.innerHTML = `
      <div class="quest-info">
        <span class="quest-title">${escapeHtml(quest.title)}</span>
        <div class="quest-meta">
          <span class="tag">${quest.category}</span>
          <span class="tag tag-xp">+${quest.xp} XP</span>
          <span class="tag tag-gold">+${goldReward} PO</span>
          ${quest.repeatable ? '<span class="tag">↻ Répétable</span>' : ''}
        </div>
      </div>
      <div class="quest-actions">
        <button class="btn-complete" data-id="${quest.id}">Valider</button>
        <button class="btn-delete" data-del="${quest.id}" title="Supprimer">✕</button>
      </div>
    `;
    listEl.appendChild(li);
  });
}

function renderRewards() {
  const listEl = document.getElementById('reward-list');
  listEl.innerHTML = '';

  if (state.rewards.length === 0) {
    listEl.innerHTML = `<li class="empty-state">Ajoute tes propres récompenses IRL ci-dessus !</li>`;
    return;
  }

  state.rewards.forEach(reward => {
    const canAfford = state.gold >= reward.cost;
    const li = document.createElement('li');
    li.className = 'quest-item';
    li.innerHTML = `
      <div class="quest-info">
        <span class="quest-title">${escapeHtml(reward.title)}</span>
        <div class="quest-meta">
          <span class="tag tag-gold">Coût : ${reward.cost} PO</span>
        </div>
      </div>
      <div class="quest-actions">
        <button class="btn-buy" data-buy="${reward.id}" ${canAfford ? '' : 'disabled'}>S'offrir</button>
        <button class="btn-delete" data-del-reward="${reward.id}" title="Supprimer">✕</button>
      </div>
    `;
    listEl.appendChild(li);
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// --- Événements DOM ---
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn, .tab-content').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

document.getElementById('daily-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const titleInput = document.getElementById('daily-title');
  const weight = parseInt(document.getElementById('daily-weight').value, 10);
  state.dailies.push({
    id: Date.now(),
    title: titleInput.value.trim(),
    weight,
    completedToday: false
  });
  titleInput.value = '';
  saveState();
  render();
});

document.getElementById('daily-list').addEventListener('change', (e) => {
  if (e.target.dataset.toggleDaily) {
    toggleDaily(Number(e.target.dataset.toggleDaily));
  }
});

document.getElementById('daily-list').addEventListener('click', (e) => {
  if (e.target.dataset.delDaily) {
    state.dailies = state.dailies.filter(d => d.id !== Number(e.target.dataset.delDaily));
    saveState();
    render();
  }
});

document.getElementById('quest-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const titleInput = document.getElementById('quest-title');
  state.quests.unshift({
    id: Date.now(),
    title: titleInput.value.trim(),
    category: document.getElementById('quest-category').value,
    xp: parseInt(document.getElementById('quest-difficulty').value, 10),
    repeatable: document.getElementById('quest-repeatable').checked
  });
  titleInput.value = '';
  saveState();
  render();
});

document.getElementById('quest-list').addEventListener('click', (e) => {
  if (e.target.dataset.id) completeQuest(Number(e.target.dataset.id));
  if (e.target.dataset.del) {
    state.quests = state.quests.filter(q => q.id !== Number(e.target.dataset.del));
    saveState();
    render();
  }
});

// Événements Compteurs de sobriété
document.getElementById('tracker-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('tracker-title').value.trim();
  const dateVal = document.getElementById('tracker-date').value;
  const cost = parseFloat(document.getElementById('tracker-cost').value) || 0;
  const presetKey = document.getElementById('tracker-preset').value;
  if (!title || !dateVal) return;

  state.trackers.push({
    id: 'trk_' + Date.now(),
    title,
    startDate: `${dateVal}T08:00:00`,
    dailyCost: cost,
    milestones: structuredClone(MILESTONE_PRESETS[presetKey] || [])
  });

  document.getElementById('tracker-title').value = '';
  saveState();
  render();
});

document.getElementById('trackers-container')?.addEventListener('submit', (e) => {
  if (e.target.dataset.addMs) {
    e.preventDefault();
    const tracker = state.trackers.find(t => t.id === e.target.dataset.addMs);
    if (!tracker) return;
    const days = parseInt(e.target.msDays.value, 10);
    const label = e.target.msLabel.value.trim();
    if (!days || !label) return;

    tracker.milestones = tracker.milestones || [];
    tracker.milestones.push({ days, label });
    saveState();
    render();
  }
});

document.getElementById('trackers-container')?.addEventListener('click', (e) => {
  if (e.target.dataset.delMs) {
    const [trkId, idxStr] = e.target.dataset.delMs.split(':');
    const tracker = state.trackers.find(t => t.id === trkId);
    if (tracker && tracker.milestones) {
      tracker.milestones.splice(Number(idxStr), 1);
      saveState();
      render();
    }
  }
  if (e.target.dataset.relapse) {
    const t = state.trackers.find(x => x.id === e.target.dataset.relapse);
    if (t && confirm(`Remettre le compteur "${t.title}" à zéro maintenant ?`)) {
      t.startDate = new Date().toISOString();
      state.globalKarma -= 15;
      saveState();
      render();
      showToast('Compteur remis à zéro. On repart tout de suite !');
    }
  }
  if (e.target.dataset.delTracker) {
    state.trackers = state.trackers.filter(x => x.id !== e.target.dataset.delTracker);
    saveState();
    render();
  }
});

// Boutique
document.getElementById('reward-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const titleInput = document.getElementById('reward-title');
  const costInput = document.getElementById('reward-cost');
  state.rewards.push({
    id: Date.now(),
    title: titleInput.value.trim(),
    cost: parseInt(costInput.value, 10)
  });
  titleInput.value = '';
  saveState();
  render();
});

document.getElementById('reward-list').addEventListener('click', (e) => {
  if (e.target.dataset.buy) {
    const reward = state.rewards.find(r => r.id === Number(e.target.dataset.buy));
    if (reward && state.gold >= reward.cost) {
      state.gold -= reward.cost;
      saveState();
      render();
      showToast(`🎁 Récompense débloquée : ${reward.title} !`);
    }
  }
  if (e.target.dataset.delReward) {
    state.rewards = state.rewards.filter(r => r.id !== Number(e.target.dataset.delReward));
    saveState();
    render();
  }
});

document.getElementById('filter-category').addEventListener('change', render);

// Événements Synchro GitHub Gist
document.getElementById('btn-save-sync').addEventListener('click', () => {
  const gistId = document.getElementById('gist-id').value;
  const token = document.getElementById('gist-token').value;
  saveSyncConfig(gistId, token);
  if (gistId && token) {
    pullFromGist(true);
  } else {
    setSyncStatus('Non configuré (Local uniquement)');
    showToast('Synchronisation cloud désactivée.');
  }
});

document.getElementById('btn-force-sync').addEventListener('click', () => {
  pullFromGist(true);
});

// Export / Import / Reset
document.getElementById('btn-export').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `questlog-v8-backup-${getTodayStr()}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('input-import').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const imported = JSON.parse(event.target.result);
      if (typeof imported.level === 'number' && Array.isArray(imported.quests)) {
        state = normalizeState(imported);
        saveState();
        render();
        showToast('Sauvegarde importée !');
      }
    } catch { showToast('Fichier invalide.'); }
  };
  reader.readAsText(file);
  e.target.value = '';
});

document.getElementById('btn-reset').addEventListener('click', () => {
  if (confirm('Réinitialiser la progression locale sur cet appareil ?')) {
    state = structuredClone(defaultState);
    saveState(false, true);
    render();
    showToast('Profil local remis à zéro. Clique sur Sync pour charger le cloud.');
  }
});

let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.add('hidden'), 3500);
}

// Initialisation
if (syncConfig.gistId) document.getElementById('gist-id').value = syncConfig.gistId;
if (syncConfig.token) document.getElementById('gist-token').value = syncConfig.token;

setInterval(render, 60000);

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && syncConfig.gistId && syncConfig.token) {
    pullFromGist(false);
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js'));
}

render();
if (syncConfig.gistId && syncConfig.token) {
  pullFromGist(false);
}
