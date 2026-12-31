/* =========================================================
   CONFIG : la SEULE partie à modifier
   ========================================================= */
var CONFIG = {
  code: "FAPRONO",          // code promo 1xBet
  lien: "https://reffpa.com/L?tag=d_6563609m_14241c_&site=6563609&ad=14241",  // lien affilié de sama-code-promo.pro
  googleId: "G-NSWH98QL9E",             // ID Google : G-XXXXXXX ou GTM-XXXXXXX (vide = pas de statistiques)
  banniereOrdi: "/img/sama-1xbet-bande.jpg",         // ex. "/img/banniere-ordi.gif" (vide = pas de bannière)
  banniereMobile: "/img/sama-1xbet-carre.jpg",       // ex. "/img/banniere-mobile.gif"
  whatsapp: "https://whatsapp.com/channel/0029Vb8ndj9GufIrQJ6QW42e"              // lien de la chaîne WhatsApp (vide = bouton caché)
};
/* ========================================================= */
(function () {
  var $ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var e = function (v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  var stat = function (n) { if (window.gtag) window.gtag("event", n, { page: location.pathname }); };
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  if (CONFIG.googleId) {
    var g = document.createElement("script"); g.async = true;
    if (CONFIG.googleId.indexOf("GTM-") === 0) {
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      g.src = "https://www.googletagmanager.com/gtm.js?id=" + CONFIG.googleId;
    } else {
      window.gtag("js", new Date()); window.gtag("config", CONFIG.googleId);
      g.src = "https://www.googletagmanager.com/gtag/js?id=" + CONFIG.googleId;
    }
    document.head.appendChild(g);
  }

  $("[data-code]").forEach(function (x) { x.textContent = CONFIG.code; });
  function lier(a, nom) {
    a.href = CONFIG.lien; a.target = "_blank"; a.rel = "sponsored nofollow noopener";
    a.addEventListener("click", function () { stat(nom); });
  }
  $("a[data-1xbet]").forEach(function (a) { lier(a, "clic_affilie"); });
  $("[data-copier]").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.innerHTML, fin = function (m) { b.textContent = m; setTimeout(function () { b.innerHTML = t; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(CONFIG.code).then(function () { fin("Code copié"); }, function () { fin(CONFIG.code); });
      else fin(CONFIG.code);
      stat("copie_code");
    });
  });
  // Bannière au milieu de chaque article de blog
  if (/^\/blog\/[^\/]+\//.test(location.pathname) && !document.querySelector(".pub")) {
    var titres = $(".tx > h2");
    if (titres.length > 2) {
      var pub = document.createElement("div"); pub.className = "pub";
      titres[2].parentNode.insertBefore(pub, titres[2]);
    }
  }
  if (CONFIG.banniereOrdi && CONFIG.banniereMobile) $(".pub").forEach(function (z) {
    z.innerHTML = '<a><picture><source media="(max-width:760px)" srcset="' + e(CONFIG.banniereMobile) + '"><img loading="lazy" src="' + e(CONFIG.banniereOrdi) + '" alt="Code promo 1xBet Sénégal ' + e(CONFIG.code) + '"></picture></a><span class="mini">Publicité, 18 ans et plus</span>';
    lier(z.querySelector("a"), "clic_banniere");
    z.querySelector("img").onerror = function () { z.innerHTML = ""; };
  });
  if (CONFIG.whatsapp) {
    // Bandeau au-dessus du pied de page, sur toutes les pages
    var pied = document.querySelector(".pied");
    if (pied) {
      var bande = document.createElement("section");
      bande.className = "bande"; bande.innerHTML = '<div class="l"><div><h2>Les pronos sur ton WhatsApp</h2><p>Suis Football Afrik, notre chaîne gratuite. Ton numéro reste caché des autres abonnés.</p></div><div data-wa></div></div>';
      pied.parentNode.insertBefore(bande, pied);
    }
    var ico = '<svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5 2.4 3.6 5.8 5c2.2.9 3 1 4.1.8.7-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.2-.3-.5-.4z"/></svg>';
    $("[data-wa]").forEach(function (z) {
      z.innerHTML = '<a class="b wa" target="_blank" rel="noopener" href="' + e(CONFIG.whatsapp) + '">' + ico + "Suivre la chaîne WhatsApp</a>";
      z.firstChild.addEventListener("click", function () { stat("clic_whatsapp"); });
    });
  }
  var m = document.querySelector(".mn");
  if (m) m.addEventListener("click", function () { m.setAttribute("aria-expanded", document.querySelector(".tete").classList.toggle("ouvert")); });

  /* ---- Contenus publiés depuis /admin (data/site.json) ---- */
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  function jour(d) { var p = String(d || "").split("-"); return p.length === 3 ? (+p[2] === 1 ? "1er" : +p[2]) + " " + MOIS[p[1] - 1] + " " + p[0] : e(d); }
  function heure(h) { return h ? " à " + e(h.replace(":", " h ")) : ""; }
  var auj = new Date().toISOString().slice(0, 10);   // Dakar = GMT
  var parDate = function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : (a.heure || "") < (b.heure || "") ? -1 : 1; };
  function prono(p) {
    var r = p.resultat ? '<span class="res ' + (p.resultat === "Gagné" ? "ok" : p.resultat === "Perdu" ? "ko" : "") + '">' + e(p.resultat) + (p.score ? " (" + e(p.score) + ")" : "") + "</span>" : "";
    return '<article><div class="q"><b>' + jour(p.date) + "</b>" + (p.heure ? e(p.heure.replace(":", " h ")) + ", " : "") + e(p.competition) + "</div><div><h3>" + e(p.match) + "</h3><p>" + e(p.analyse) + '</p></div><div class="c">Notre choix<b>' + e(p.choix) + "</b>" + r + "</div></article>";
  }
  var vide = function (t) { return '<p style="padding:20px 0;margin:0">' + t + "</p>"; };
  function classement(l, moi, max) {
    var x = l.map(function (c) { var o = Object.assign({}, c); ["v", "n", "d", "bp", "bc"].forEach(function (k) { o[k] = +c[k] || 0; }); o.j = o.v + o.n + o.d; o.pts = o.v * 3 + o.n; o.dif = o.bp - o.bc; return o; })
      .sort(function (a, b) { return b.pts - a.pts || b.dif - a.dif || b.bp - a.bp; });
    return '<table><thead><tr><th>Rang</th><th>Équipe</th><th class="n">J</th><th class="n opt">V</th><th class="n opt">N</th><th class="n opt">D</th><th class="n">Diff.</th><th class="n">Pts</th></tr></thead><tbody>' +
      x.slice(0, max || 99).map(function (c, i) {
        return "<tr" + (c.equipe === moi ? ' class="moi"' : "") + "><td>" + (i + 1) + "</td><td>" + e(c.equipe) + '</td><td class="n">' + c.j + '</td><td class="n opt">' + c.v + '</td><td class="n opt">' + c.n + '</td><td class="n opt">' + c.d + '</td><td class="n">' + (c.dif > 0 ? "+" : c.dif < 0 ? "−" : "") + Math.abs(c.dif) + '</td><td class="n">' + c.pts + "</td></tr>";
      }).join("") + "</tbody></table>";
  }
  function matchs(l) {
    return "<table><thead><tr><th>Date</th><th>Match</th><th class=\"opt\">Compétition</th><th class=\"n\">Score</th></tr></thead><tbody>" + l.map(function (x) {
      return '<tr><td>' + jour(x.date) + (x.heure && !x.score ? heure(x.heure) : "") + "</td><td>" + e(x.match) + '</td><td class="opt">' + e(x.competition) + '</td><td class="n nb">' + e(x.score || "à venir") + "</td></tr>";
    }).join("") + "</tbody></table>";
  }
  var V = {
    pronos: function (d, n) { var l = d.pronos.filter(function (p) { return p.date >= auj && !p.resultat; }).sort(parDate); return l.length ? l.slice(0, n || 99).map(prono).join("") : vide("Les prochains pronos sont en préparation. Reviens avant le prochain week-end de championnat."); },
    passes: function (d) { var l = d.pronos.filter(function (p) { return p.date < auj || p.resultat; }).sort(parDate).reverse(); return l.length ? l.slice(0, 30).map(prono).join("") : vide("Chaque prono restera affiché ici avec son résultat, gagné ou perdu."); },
    prochain: function (d) { var l = d.lions.filter(function (x) { return x.date >= auj && !x.score; }).sort(parDate); if (!l.length) return ""; var x = l[0]; return '<div class="aff">' + e(x.match) + "</div><p>" + jour(x.date) + heure(x.heure) + ", " + e(x.competition) + "</p>"; },
    lions: function (d) { return matchs(d.lions.filter(function (x) { return !x.score; }).sort(parDate)); },
    lionsres: function (d) { return matchs(d.lions.filter(function (x) { return x.score; }).sort(parDate).reverse()); },
    groupe: function (d) { return classement(d.groupe, "Sénégal"); },
    ligue: function (d, n) { return classement(d.ligue1, "", n); },
    ligmatchs: function (d) { var l = d.ligue1_matchs.slice().sort(parDate); return l.length ? matchs(l) : ""; },
    europe: function (d, n) { return "<table><thead><tr><th>Joueur</th><th>Club</th><th>Dernière info</th></tr></thead><tbody>" + d.europe.slice(0, n || 99).map(function (x) { return "<tr><td><b>" + e(x.joueur) + "</b></td><td>" + e(x.club) + "</td><td>" + e(x.info) + "</td></tr>"; }).join("") + "</tbody></table>"; },
    maj: function (d) { return "Mis à jour le " + jour(d.maj); }
  };
  var z = $("[data-v]");
  if (z.length) fetch("/data/site.json?t=" + Date.now()).then(function (r) { return r.json(); }).then(function (d) {
    z.forEach(function (x) { x.innerHTML = V[x.dataset.v](d, +x.dataset.max || 0); });
  }).catch(function () {});
})();
