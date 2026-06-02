import { useState, useEffect } from "react";

const LOGO_PARTS = [
  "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",
];
const LOGO_SRC = "data:image/png;base64," + LOGO_PARTS.join("");

const SB_URL = "https://zwdjwzfjxmejcohewbdu.supabase.co";
const SB_KEY = "sb_publishable_JvnpqVIW_fh9dpr0Px5pwg_fBdgDw_N";

async function sbFetch(method, path, body, token) {
  const r = await fetch(SB_URL + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      "apikey": SB_KEY,
      "Authorization": "Bearer " + (token || SB_KEY),
      "Prefer": method === "POST" ? "return=representation" : ""
    },
    body: body ? JSON.stringify(body) : null
  });
  const d = await r.json();
  if (!r.ok) throw d;
  return d;
}

async function authPost(endpoint, body) {
  const r = await fetch(SB_URL + endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", "apikey": SB_KEY },
    body: JSON.stringify(body)
  });
  const d = await r.json();
  if (d.error || d.error_description) throw d;
  return d;
}

const MATIERES = {
  francais: { label: "Français", icon: "📖", color: "#0f766e", bg: "linear-gradient(135deg,#0f766e,#14b8a6)" },
  maths:    { label: "Mathématiques", icon: "🔢", color: "#0369a1", bg: "linear-gradient(135deg,#0369a1,#38bdf8)" },
  eveil:    { label: "Éveil", icon: "🌍", color: "#7c3aed", bg: "linear-gradient(135deg,#7c3aed,#a78bfa)" }
};

const QUIZ = {
  francais: [
    { id:1, domain:"Lecture", question:"Qu'est-ce qu'une inférence dans un texte ?", options:["Info explicitement écrite","Info à déduire du contexte","Un titre de chapitre","Une note de bas de page"], correct:1 },
    { id:2, domain:"Grammaire", question:"Dans la phrase «Les enfants jouent», quel est le sujet ?", options:["jouent","Les","Les enfants","enfants"], correct:2 },
    { id:3, domain:"Orthographe", question:"Quelle est la bonne orthographe ?", options:["ils mangent","ils mangents","ils manges","ils mangez"], correct:0 },
    { id:4, domain:"Vocabulaire", question:"Synonyme de «rapide» ?", options:["lent","vif","calme","lourd"], correct:1 },
    { id:5, domain:"Écriture", question:"Qu'est-ce qu'un connecteur temporel ?", options:["Relie deux idées opposées","Indique le temps ou l'ordre","Designe un lieu","Un pronom"], correct:1 },
    { id:6, domain:"Lecture", question:"But d'un texte argumentatif ?", options:["Raconter une histoire","Decrire un lieu","Convaincre le lecteur","Expliquer une recette"], correct:2 }
  ],
  maths: [
    { id:1, domain:"Numération", question:"Chiffre des centaines dans 4 728 ?", options:["4","7","2","8"], correct:1 },
    { id:2, domain:"Calcul", question:"12 x 8 = ?", options:["86","96","102","88"], correct:1 },
    { id:3, domain:"Géométrie", question:"Combien de faces a un cube ?", options:["4","5","6","8"], correct:2 },
    { id:4, domain:"Mesures", question:"Combien de cm dans 3,5 mètres ?", options:["35","305","350","3500"], correct:2 },
    { id:5, domain:"Problèmes", question:"Train à 120km/h pendant 2h30. Distance ?", options:["240 km","280 km","300 km","360 km"], correct:2 },
    { id:6, domain:"Calcul", question:"1000 - 378 = ?", options:["622","632","612","722"], correct:0 }
  ],
  eveil: [
    { id:1, domain:"Sciences", question:"Où se déroule la photosynthèse ?", options:["La racine","La tige","La feuille","La fleur"], correct:2 },
    { id:2, domain:"Histoire", question:"Indépendance de la Belgique ?", options:["1789","1815","1830","1848"], correct:2 },
    { id:3, domain:"Géographie", question:"Capitale de la Flandre ?", options:["Gand","Anvers","Bruxelles","Liege"], correct:2 },
    { id:4, domain:"Sciences", question:"Gaz absorbé pour la photosynthèse ?", options:["Oxygene","Azote","CO2","Hydrogene"], correct:2 },
    { id:5, domain:"Citoyenneté", question:"Document qui garantit les droits de l'enfant ?", options:["Constitution belge","Convention ONU","Traite Maastricht","Declaration Bruxelles"], correct:1 },
    { id:6, domain:"Histoire", question:"Qui était Jules César ?", options:["Philosophe grec","Général romain","Roi de France","Pharaon"], correct:1 }
  ]
};

const REMEDIATION = {
  "Lecture":["Lis un texte court et résume-le en 3 phrases.","Repère le thème principal et 2 idées secondaires."],
  "Grammaire":["Révise les classes de mots (nom, verbe, adjectif).","Fais 5 exercices d'analyse de phrases simples."],
  "Orthographe":["Révise les accords sujet-verbe.","Apprends 10 mots nouveaux par semaine."],
  "Vocabulaire":["Cherche 5 synonymes dans le dictionnaire.","Note les mots inconnus lors de tes lectures."],
  "Écriture":["Écris un texte de 10 lignes sur un sujet libre.","Utilise au moins 3 connecteurs logiques."],
  "Numération":["Écris des grands nombres en chiffres et en lettres.","Révise la valeur positionnelle des chiffres."],
  "Calcul":["Entraîne-toi aux tables de multiplication.","10 calculs mentaux chaque matin."],
  "Géométrie":["Dessine et nomme les formes géométriques.","Calcule périmètre et aire de figures simples."],
  "Mesures":["Convertis km, m, cm entre eux.","Résous 5 problèmes de mesures du quotidien."],
  "Problèmes":["Lis l'énoncé 2 fois avant de commencer.","Décompose le problème en étapes numérotées."],
  "Sciences":["Observe le cycle de l'eau et fais un schéma.","Réalise une expérience simple sur les plantes."],
  "Histoire":["Crée une frise chronologique de la Belgique.","Lis un texte documentaire sur l'Antiquité."],
  "Géographie":["Complète une carte muette de la Belgique.","Identifie les pays voisins et leurs capitales."],
  "Citoyenneté":["Lis un extrait de la Convention des droits de l'enfant.","Discute d'une actualité citoyenne avec tes parents."]
};

function getLevel(pct) {
  if (pct >= 80) return { label: "Excellent", color: "#0f766e" };
  if (pct >= 60) return { label: "Bien", color: "#0369a1" };
  if (pct >= 40) return { label: "À renforcer", color: "#d97706" };
  return { label: "En difficulté", color: "#dc2626" };
}

function LogoImg({ size }) {
  const s = size || 40;
  return <img src={LOGO_SRC} alt="logo" style={{ width: s, height: s, borderRadius: "50%", objectFit: "cover" }} />;
}

function Card({ children, style }) {
  return (
    <div style={Object.assign({ background: "#fff", borderRadius: 20, border: "1px solid #e5e7eb", boxShadow: "0 4px 16px rgba(0,0,0,0.07)", padding: 24 }, style)}>
      {children}
    </div>
  );
}

function Bar({ value, max, color }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div style={{ background: "#f1f5f9", borderRadius: 99, height: 8, overflow: "hidden" }}>
      <div style={{ width: pct + "%", background: color, height: "100%", borderRadius: 99, transition: "width 0.6s ease" }} />
    </div>
  );
}

function Badge({ children, color }) {
  return (
    <span style={{ background: color + "18", color: color, border: "1px solid " + color + "40", borderRadius: 99, padding: "3px 10px", fontSize: 12, fontWeight: 700 }}>
      {children}
    </span>
  );
}

function Btn({ onClick, disabled, color, full, children }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{ background: color || "#0f766e", color: "#fff", border: "none", borderRadius: 12, padding: "12px 24px", fontWeight: 700, fontSize: 15, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.6 : 1, width: full ? "100%" : "auto", transition: "opacity 0.2s" }}>
      {children}
    </button>
  );
}

function Field({ label, type, value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: "#475569", display: "block", marginBottom: 4 }}>{label}</label>
      <input type={type || "text"} value={value} onChange={onChange} placeholder={placeholder} style={{ width: "100%", padding: "11px 14px", borderRadius: 12, border: "1.5px solid #e2e8f0", fontSize: 15, outline: "none", boxSizing: "border-box" }} />
    </div>
  );
}

function QuizView({ matiere, onFinish }) {
  const questions = QUIZ[matiere];
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const q = questions[idx];
  const isLast = idx === questions.length - 1;
  const mc = MATIERES[matiere].color;

  function confirm() { if (selected !== null) setConfirmed(true); }
  function next() {
    const a = [...answers, { q, selected }];
    if (isLast) {
      const score = a.filter(x => x.selected === x.q.correct).length;
      const lacunes = [...new Set(a.filter(x => x.selected !== x.q.correct).map(x => x.q.domain))];
      onFinish({ score, total: questions.length, lacunes, date: new Date().toISOString().split("T")[0] });
    } else {
      setAnswers(a); setIdx(idx + 1); setSelected(null); setConfirmed(false);
    }
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <div style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ flex: 1, background: "#f1f5f9", borderRadius: 99, height: 8, overflow: "hidden" }}>
          <div style={{ width: Math.round((idx / questions.length) * 100) + "%", background: mc, height: "100%", borderRadius: 99, transition: "width 0.4s" }} />
        </div>
        <span style={{ fontSize: 13, color: "#64748b", fontWeight: 600 }}>{idx + 1}/{questions.length}</span>
      </div>
      <Card>
        <Badge color={mc}>{q.domain}</Badge>
        <p style={{ fontSize: 18, fontWeight: 700, color: "#1e293b", margin: "16px 0 20px" }}>{q.question}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {q.options.map(function(opt, i) {
            var bg = "#f8fafc", bc = "#e2e8f0", tc = "#1e293b";
            if (confirmed) {
              if (i === q.correct) { bg = "#f0fdf4"; bc = "#22c55e"; tc = "#166534"; }
              else if (i === selected) { bg = "#fef2f2"; bc = "#ef4444"; tc = "#991b1b"; }
            } else if (i === selected) { bg = mc + "12"; bc = mc; }
            return (
              <button key={i} onClick={function() { if (!confirmed) setSelected(i); }} style={{ textAlign: "left", padding: "13px 16px", background: bg, border: "2px solid " + bc, borderRadius: 12, cursor: confirmed ? "default" : "pointer", color: tc, fontWeight: i === selected ? 700 : 400, fontSize: 15, transition: "all 0.15s" }}>
                {opt}
              </button>
            );
          })}
        </div>
        <div style={{ marginTop: 20, display: "flex", justifyContent: "flex-end" }}>
          {!confirmed
            ? <Btn onClick={confirm} disabled={selected === null} color={selected !== null ? mc : "#cbd5e1"}>Valider</Btn>
            : <Btn onClick={next} color={mc}>{isLast ? "Voir mes résultats" : "Question suivante"}</Btn>
          }
        </div>
      </Card>
    </div>
  );
}

function ResultatView({ matiere, result, onBack }) {
  const pct = Math.round((result.score / result.total) * 100);
  const level = getLevel(pct);
  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <Card style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ fontSize: 56, marginBottom: 8 }}>{pct >= 80 ? "🏆" : pct >= 60 ? "👍" : pct >= 40 ? "💪" : "📚"}</div>
        <h2 style={{ margin: "0 0 4px", color: "#1e293b" }}>Quiz {MATIERES[matiere].label} termine !</h2>
        <p style={{ color: "#64748b", marginBottom: 16 }}>Tu as obtenu <strong>{result.score}/{result.total}</strong></p>
        <div style={{ display: "inline-block", background: level.color + "15", border: "2px solid " + level.color, borderRadius: 99, padding: "8px 24px", color: level.color, fontWeight: 700, fontSize: 18 }}>
          {level.label} — {pct}%
        </div>
      </Card>
      {result.lacunes.length > 0 && (
        <Card style={{ marginBottom: 20 }}>
          <h3 style={{ margin: "0 0 16px", color: "#1e293b" }}>📋 Remédiation personnalisée</h3>
          {result.lacunes.map(function(lacune) {
            return (
              <div key={lacune} style={{ marginBottom: 16 }}>
                <Badge color="#dc2626">{lacune}</Badge>
                <ul style={{ margin: "8px 0 0 16px", padding: 0, color: "#475569", fontSize: 14 }}>
                  {(REMEDIATION[lacune] || []).map(function(tip, i) { return <li key={i} style={{ marginBottom: 4 }}>{tip}</li>; })}
                </ul>
              </div>
            );
          })}
        </Card>
      )}
      {result.lacunes.length === 0 && (
        <Card style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", marginBottom: 20 }}>
          <p style={{ margin: 0, color: "#166534", fontWeight: 700 }}>🎉 Bravo ! Aucune lacune détectée !</p>
        </Card>
      )}
      <button onClick={onBack} style={{ background: "#f1f5f9", color: "#475569", border: "none", borderRadius: 12, padding: "10px 20px", cursor: "pointer", fontWeight: 600 }}>← Retour</button>
    </div>
  );
}

function EspaceÉlève({ user, token }) {
  const [results, setResults] = useState({});
  const [quiz, setQuiz] = useState(null);
  const [showResult, setShowResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(function() {
    sbFetch("GET", "/rest/v1/quiz_results?user_id=eq." + user.id + "&select=*", null, token)
      .then(function(data) {
        var out = {};
        data.forEach(function(r) { out[r.matiere] = { score: r.score, total: r.total, lacunes: JSON.parse(r.lacunes || "[]"), date: r.date }; });
        setResults(out);
      }).catch(function() {}).finally(function() { setLoading(false); });
  }, [user.id, token]);

  async function handleFinish(matiere, result) {
    setResults(function(prev) { return Object.assign({}, prev, { [matiere]: result }); });
    setQuiz(null); setShowResult(matiere);
    try {
      var ex = await sbFetch("GET", "/rest/v1/quiz_results?user_id=eq." + user.id + "&matiere=eq." + matiere + "&select=id", null, token);
      var payload = { user_id: user.id, matiere: matiere, score: result.score, total: result.total, lacunes: JSON.stringify(result.lacunes), date: result.date };
      if (ex.length > 0) await sbFetch("PATCH", "/rest/v1/quiz_results?id=eq." + ex[0].id, payload, token);
      else await sbFetch("POST", "/rest/v1/quiz_results", payload, token);
    } catch(e) {}
  }

  if (quiz) return <QuizView matiere={quiz} onFinish={function(r) { handleFinish(quiz, r); }} />;
  if (showResult) return <ResultatView matiere={showResult} result={results[showResult]} onBack={function() { setShowResult(null); }} />;
  if (loading) return <p style={{ color: "#64748b" }}>Chargement...</p>;

  return (
    <div>
      <h2 style={{ color: "#1e293b", marginBottom: 4 }}>Bonjour {user.nom} ! 👋</h2>
      <p style={{ color: "#64748b", marginBottom: 28 }}>Classe : {user.classe} · {user.ecole}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 20 }}>
        {Object.keys(MATIERES).map(function(key) {
          var m = MATIERES[key];
          var r = results[key];
          var pct = r ? Math.round((r.score / r.total) * 100) : null;
          var level = pct !== null ? getLevel(pct) : null;
          return (
            <Card key={key} style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ background: m.bg, padding: "20px 24px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 32 }}>{m.icon}</span>
                <div>
                  <div style={{ fontWeight: 800, color: "#fff", fontSize: 16 }}>{m.label}</div>
                  {level && <span style={{ background: "rgba(255,255,255,0.25)", color: "#fff", borderRadius: 99, padding: "2px 10px", fontSize: 12, fontWeight: 700 }}>{level.label} — {pct}%</span>}
                </div>
              </div>
              <div style={{ padding: "16px 24px 20px" }}>
                {r ? (
                  <div>
                    <Bar value={r.score} max={r.total} color={m.color} />
                    <p style={{ fontSize: 13, color: "#94a3b8", margin: "8px 0 14px" }}>{r.score}/{r.total} bonnes réponses · {r.date}</p>
                    {r.lacunes.length > 0 && <p style={{ fontSize: 13, color: "#dc2626", margin: "0 0 12px", fontWeight: 600 }}>⚠ {r.lacunes.length} lacune(s)</p>}
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={function() { setShowResult(key); }} style={{ flex: 1, background: m.color + "12", color: m.color, border: "1px solid " + m.color + "30", borderRadius: 10, padding: "9px 0", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>Remédiation</button>
                      <button onClick={function() { setQuiz(key); }} style={{ flex: 1, background: m.color, color: "#fff", border: "none", borderRadius: 10, padding: "9px 0", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>Refaire</button>
                    </div>
                  </div>
                ) : (
                  <Btn onClick={function() { setQuiz(key); }} color={m.color} full>Commencer le quiz →</Btn>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function EspaceProf({ user, token }) {
  const [eleves, setÉlèves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(function() {
    sbFetch("GET", "/rest/v1/profiles?role=eq.eleve&classe=eq." + encodeURIComponent(user.classe) + "&ecole=eq." + encodeURIComponent(user.ecole) + "&select=*", null, token)
      .then(async function(profiles) {
        var all = await Promise.all(profiles.map(async function(p) {
          var data = await sbFetch("GET", "/rest/v1/quiz_results?user_id=eq." + p.id + "&select=*", null, token);
          var res = {};
          data.forEach(function(r) { res[r.matiere] = { score: r.score, total: r.total }; });
          return Object.assign({}, p, { results: res });
        }));
        setÉlèves(all);
      }).catch(function() {}).finally(function() { setLoading(false); });
  }, [user.classe, user.ecole, token]);

  if (loading) return <p style={{ color: "#64748b" }}>Chargement...</p>;

  return (
    <div>
      <h2 style={{ color: "#1e293b", marginBottom: 4 }}>🧑‍🏫 Classe {user.classe}</h2>
      <p style={{ color: "#64748b", marginBottom: 24 }}>{eleves.length} élève(s) · {user.ecole}</p>
      {eleves.length === 0 ? (
        <Card><p style={{ color: "#94a3b8", textAlign: "center" }}>Aucun élève inscrit dans cette classe pour le moment.</p></Card>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#f8fafc" }}>
                <th style={{ padding: "12px 16px", textAlign: "left", color: "#64748b", fontWeight: 700, borderBottom: "2px solid #e2e8f0" }}>Élève</th>
                {Object.keys(MATIERES).map(function(k) { return <th key={k} style={{ padding: "12px 16px", textAlign: "center", color: "#64748b", fontWeight: 700, borderBottom: "2px solid #e2e8f0" }}>{MATIERES[k].icon} {MATIERES[k].label}</th>; })}
              </tr>
            </thead>
            <tbody>
              {eleves.map(function(e) {
                return (
                  <tr key={e.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 600, color: "#1e293b" }}>{e.nom}</td>
                    {Object.keys(MATIERES).map(function(k) {
                      var r = e.results[k];
                      if (!r) return <td key={k} style={{ padding: "12px 16px", textAlign: "center", color: "#94a3b8" }}>—</td>;
                      var pct = Math.round((r.score / r.total) * 100);
                      var lv = getLevel(pct);
                      return <td key={k} style={{ padding: "12px 16px", textAlign: "center" }}><span style={{ background: lv.color + "15", color: lv.color, borderRadius: 99, padding: "3px 10px", fontWeight: 700 }}>{pct}%</span></td>;
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function EspaceParent({ user, token }) {
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(function() {
    if (!user.enfant_id) { setLoading(false); return; }
    sbFetch("GET", "/rest/v1/quiz_results?user_id=eq." + user.enfant_id + "&select=*", null, token)
      .then(function(data) {
        var out = {};
        data.forEach(function(r) { out[r.matiere] = { score: r.score, total: r.total, lacunes: JSON.parse(r.lacunes || "[]"), date: r.date }; });
        setResults(out);
      }).catch(function() {}).finally(function() { setLoading(false); });
  }, [user.enfant_id, token]);

  if (loading) return <p style={{ color: "#64748b" }}>Chargement...</p>;

  return (
    <div>
      <h2 style={{ color: "#1e293b", marginBottom: 4 }}>👨‍👩‍👧 Suivi de votre enfant</h2>
      <p style={{ color: "#64748b", marginBottom: 24 }}>{user.ecole}</p>
      {!user.enfant_id && <Card><p style={{ color: "#94a3b8" }}>Aucun enfant associé. Contactez l'école.</p></Card>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 20 }}>
        {Object.keys(MATIERES).map(function(key) {
          var m = MATIERES[key];
          var r = results[key];
          var pct = r ? Math.round((r.score / r.total) * 100) : null;
          var level = pct !== null ? getLevel(pct) : null;
          return (
            <Card key={key} style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ background: m.bg, padding: "16px 20px", display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 28 }}>{m.icon}</span>
                <div>
                  <div style={{ fontWeight: 800, color: "#fff" }}>{m.label}</div>
                  {level && <span style={{ background: "rgba(255,255,255,0.25)", color: "#fff", borderRadius: 99, padding: "2px 8px", fontSize: 12, fontWeight: 700 }}>{level.label} — {pct}%</span>}
                </div>
              </div>
              <div style={{ padding: "16px 20px" }}>
                {r ? (
                  <div>
                    <Bar value={r.score} max={r.total} color={m.color} />
                    <p style={{ fontSize: 13, color: "#94a3b8", margin: "8px 0 8px" }}>Quiz du {r.date}</p>
                    {r.lacunes.length > 0
                      ? <div>{r.lacunes.map(function(l) { return <div key={l} style={{ fontSize: 13, color: "#dc2626", fontWeight: 600, marginBottom: 2 }}>• {l}</div>; })}</div>
                      : <p style={{ fontSize: 13, color: "#166534", fontWeight: 700 }}>✅ Aucune lacune !</p>
                    }
                  </div>
                ) : <p style={{ color: "#94a3b8", fontSize: 14 }}>Quiz pas encore réalisé</p>}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function EspaceDirection({ token }) {
  const [stats, setStats] = useState({ eleves: 0, profs: 0, quiz: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(function() {
    Promise.all([
      sbFetch("GET", "/rest/v1/profiles?role=eq.eleve&select=id", null, token),
      sbFetch("GET", "/rest/v1/profiles?role=eq.prof&select=id", null, token),
      sbFetch("GET", "/rest/v1/quiz_results?select=id", null, token)
    ]).then(function(res) {
      setStats({ eleves: res[0].length, profs: res[1].length, quiz: res[2].length });
    }).catch(function() {}).finally(function() { setLoading(false); });
  }, [token]);

  if (loading) return <p style={{ color: "#64748b" }}>Chargement...</p>;

  var items = [
    { label: "Écoles", value: 1, icon: "🏫" },
    { label: "Élèves", value: stats.eleves, icon: "🎒" },
    { label: "Professeurs", value: stats.profs, icon: "🧑‍🏫" },
    { label: "Quiz réalisés", value: stats.quiz, icon: "✅" }
  ];

  return (
    <div>
      <h2 style={{ color: "#1e293b", marginBottom: 24 }}>🏫 Vue d'ensemble — Direction</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 16 }}>
        {items.map(function(s) {
          return (
            <Card key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#0f766e" }}>{s.value}</div>
              <div style={{ fontSize: 13, color: "#64748b" }}>{s.label}</div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function AuthShell({ children }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#f0fdfa,#e0f2fe)", padding: 16 }}>
      <div style={{ background: "#fff", borderRadius: 20, border: "1px solid #e5e7eb", boxShadow: "0 8px 32px rgba(0,0,0,0.1)", padding: 36, width: "100%", maxWidth: 440 }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <LogoImg size={80} />
          <h1 style={{ fontSize: 20, fontWeight: 800, color: "#1e293b", margin: "10px 0 0" }}>Le CEB, en route pour tout déchirer !</h1>
        </div>
        {children}
      </div>
    </div>
  );
}

function LoginPage({ role, onLogin, onGoRegister, loading }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  var labels = { eleve: "🎒 Espace Élève", prof: "🧑‍🏫 Espace Professeur", parent: "👨‍👩‍👧 Espace Parent", direction: "🏫 Espace Direction" };
  return (
    <AuthShell>
      <h2 style={{ margin: "0 0 24px", color: "#1e293b", textAlign: "center", fontSize: 18 }}>{labels[role]}</h2>
      <Field label="Email" type="email" value={email} onChange={function(e) { setEmail(e.target.value); }} placeholder="ton@email.be" />
      <Field label="Mot de passe" type="password" value={pw} onChange={function(e) { setPw(e.target.value); }} placeholder="••••••••" />
      <Btn onClick={function() { onLogin(email, pw); }} disabled={loading} color="#0f766e" full>{loading ? "Connexion..." : "Se connecter"}</Btn>
      <p style={{ textAlign: "center", fontSize: 13, color: "#64748b", marginTop: 16 }}>
        Pas de compte ?{" "}
        <button onClick={onGoRegister} style={{ background: "none", border: "none", color: "#0f766e", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>Créer un compte</button>
      </p>
    </AuthShell>
  );
}

function RegisterPage({ role, onRegister, onGoLogin, loading }) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [ecole, setEcole] = useState("École Aubier");
  const [classe, setClasse] = useState("");
  var labels = { eleve: "🎒 Élève", prof: "🧑‍🏫 Professeur", parent: "👨‍👩‍👧 Parent", direction: "🏫 Direction" };

  function submit() {
    alert("Bouton clique ! nom=" + nom + " email=" + email + " pw.length=" + pw.length);
    if (!nom || !email || !pw) { alert("Remplis tous les champs."); return; }
    if (pw !== pw2) { alert("Mots de passe différents."); return; }
    if (pw.length < 6) { alert("Mot de passe trop court (min. 6 caractères)."); return; }
    alert("Appel onRegister...");
    onRegister(email, pw, { nom: nom, role: role, ecole: ecole, classe: classe });
  }

  return (
    <AuthShell>
      <h2 style={{ margin: "0 0 20px", color: "#1e293b", textAlign: "center", fontSize: 18 }}>Créer un compte — {labels[role]}</h2>
      <Field label="Nom complet" value={nom} onChange={function(e) { setNom(e.target.value); }} placeholder="Prénom Nom" />
      <Field label="Email" type="email" value={email} onChange={function(e) { setEmail(e.target.value); }} placeholder="ton@email.be" />
      <Field label="Mot de passe" type="password" value={pw} onChange={function(e) { setPw(e.target.value); }} placeholder="Min. 6 caractères" />
      <Field label="Confirmer" type="password" value={pw2} onChange={function(e) { setPw2(e.target.value); }} placeholder="Répète le mot de passe" />
      <Field label="Ecole" value={ecole} onChange={function(e) { setEcole(e.target.value); }} placeholder="Nom de l'école" />
      {(role === "eleve" || role === "prof") && <Field label="Classe" value={classe} onChange={function(e) { setClasse(e.target.value); }} placeholder="ex: 6A" />}
      <button onClick={submit} style={{ background: "#0f766e", color: "#fff", border: "none", borderRadius: 12, padding: "12px 24px", fontWeight: 700, fontSize: 15, cursor: "pointer", width: "100%" }}>Créer mon compte</button>
      <p style={{ textAlign: "center", fontSize: 13, color: "#64748b", marginTop: 16 }}>
        Déjà un compte ?{" "}
        <button onClick={onGoLogin} style={{ background: "none", border: "none", color: "#0f766e", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>Se connecter</button>
      </p>
    </AuthShell>
  );
}

function Accueil({ onSelectRole }) {
  var roles = [
    { role: "eleve", icon: "🎒", title: "Élève", desc: "Je veux progresser dans mes matières." },
    { role: "prof", icon: "🧑‍🏫", title: "Professeur", desc: "Je suis l'évolution de ma classe." },
    { role: "parent", icon: "👨‍👩‍👧", title: "Parent", desc: "Je suis la progression de mon enfant." },
    { role: "direction", icon: "🏫", title: "Direction", desc: "Je supervise plusieurs classes." }
  ];
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#f0fdfa,#e0f2fe)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <LogoImg size={100} />
      <h1 style={{ fontSize: 28, fontWeight: 800, color: "#1e293b", margin: "16px 0 8px", textAlign: "center" }}>Le CEB, en route pour tout déchirer !</h1>
      <p style={{ color: "#64748b", textAlign: "center", maxWidth: 440, marginBottom: 44, fontSize: 15 }}>Diagnostic personnalisé pour chaque élève. Préparation au CEB — 6e primaire.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 16, width: "100%", maxWidth: 880 }}>
        {roles.map(function(r) {
          return (
            <button key={r.role} onClick={function() { onSelectRole(r.role); }} style={{ background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 20, padding: "24px 20px", cursor: "pointer", textAlign: "left", boxShadow: "0 4px 16px rgba(0,0,0,0.07)", transition: "box-shadow 0.2s" }}>
              <div style={{ fontSize: 32, marginBottom: 10 }}>{r.icon}</div>
              <div style={{ fontWeight: 800, fontSize: 17, color: "#1e293b", marginBottom: 6 }}>{r.title}</div>
              <div style={{ fontSize: 14, color: "#64748b", marginBottom: 14 }}>{r.desc}</div>
              <div style={{ color: "#0f766e", fontWeight: 700, fontSize: 14 }}>Continuer →</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [page, setPage] = useState("accueil");
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(email, pw) {
    setLoading(true);
    try {
      var s = await authPost("/auth/v1/token?grant_type=password", { email: email, password: pw });
      var p = await sbFetch("GET", "/rest/v1/profiles?id=eq." + s.user.id + "&select=*", null, s.access_token);
      if (!p || p.length === 0) throw { error: "Profil introuvable. Confirme ton email d'abord." };
      setSession(s); setProfile(p[0]); setPage("dashboard");
    } catch(e) { alert(e.error_description || e.error || e.message || "Erreur de connexion"); }
    setLoading(false);
  }

  async function handleRegister(email, pw, meta) {
    setLoading(true);
    alert("handleRegister appelé pour : " + email);
    try {
      const res = await authPost("/auth/v1/signup", { email: email, password: pw, data: meta });
      alert("Reponse Supabase : " + JSON.stringify(res).substring(0, 200));
      setPage("login");
    } catch(e) {
      alert("ERREUR : " + JSON.stringify(e).substring(0, 300));
    }
    setLoading(false);
  }

  if (page === "accueil") return <Accueil onSelectRole={function(r) { setRole(r); setPage("login"); }} />;
  if (page === "login") return <LoginPage role={role} loading={loading} onLogin={handleLogin} onGoRegister={function() { setPage("register"); }} />;
  if (page === "register") return <RegisterPage role={role} loading={loading} onRegister={handleRegister} onGoLogin={function() { setPage("login"); }} />;
  if (!profile) return <div style={{ padding: 40, textAlign: "center", color: "#64748b" }}>Chargement...</div>;

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "system-ui, sans-serif" }}>
      <nav style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "10px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <LogoImg size={38} />
          <span style={{ fontWeight: 800, color: "#1e293b", fontSize: 16 }}>Le CEB !</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 13, color: "#64748b" }}>{profile.nom}</span>
          <button onClick={function() { setSession(null); setProfile(null); setPage("accueil"); }} style={{ background: "#f1f5f9", color: "#64748b", border: "none", borderRadius: 10, padding: "7px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Déconnexion</button>
        </div>
      </nav>
      <main style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 20px" }}>
        {profile.role === "eleve" && <EspaceEleve user={profile} token={session.access_token} />}
        {profile.role === "prof" && <EspaceProf user={profile} token={session.access_token} />}
        {profile.role === "parent" && <EspaceParent user={profile} token={session.access_token} />}
        {profile.role === "direction" && <EspaceDirection token={session.access_token} />}
      </main>
    </div>
  );
}
