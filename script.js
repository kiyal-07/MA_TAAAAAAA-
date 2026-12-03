const annee = 2026;

const calendrier = document.getElementById("calendrier");
const messageFinal = document.getElementById("messageFinal");
const maintenant = new Date();
const jourFinal = new Date(annee, 11, 25);
const nouvelAn = new Date(annee + 1, 0, 1);

const dateDuJour = new Date(
  maintenant.getFullYear(),
  maintenant.getMonth(),
  maintenant.getDate(),
);
const modal = document.getElementById("modal");
const texteMessage = document.getElementById("texte-message");
const boutonFermer = document.getElementById("fermer");

const messages = [
  "Chère Taa, j'ai préparé pour toi 24 petits mots, un par jour. Pas pour te dire quoi faire, seulement pour te rappeler que tu es une personne précieuse et que tu n'es pas seule. Ouvre-les à ton rythme. 💚 — Fierla",

  "Tu es une bonne amie, Taa. Pas seulement pour moi : pour tous ceux que tu écoutes, que tu soutiens, que tu fais rire. Ça ne se voit pas toujours de l'intérieur, alors je te le dis : ta bonté compte.",

  "Ce que tu traverses est lourd, et tu as le droit de le dire. Tu n'as pas à faire semblant d'aller bien avec moi. Aujourd'hui, si tu as besoin de parler, je suis là, sans jugement.",

  "Respire. Trois grandes inspirations, lentes, là, maintenant. Ça paraît petit, mais c'est souvent le début d'un jour plus léger.",

  "Tu n'as pas à tout porter seule. Demander de l'aide n'est pas une faiblesse, c'est une force. Aujourd'hui, dis à quelqu'un de confiance ce qui te pèse. À moi, si tu veux.",

  "Même quand tout est difficile autour de toi, il reste quelque chose de solide : toi. Ta patience, ta dignité, ta façon de continuer. Je les ai remarquées, et elles m'impressionnent.",

  "Tu as déjà surmonté des jours que tu croyais impossibles. Souviens-toi d'un moment difficile que tu as traversé : cette même force est toujours en toi, inchallah plus grande encore.",

  "Le repos n'est pas une perte de temps. Offre-toi aujourd'hui une vraie pause, sans culpabilité : un thé, un moment au calme, un peu de silence.",

  "Les difficultés ne durent pas toujours, même quand elles semblent interminables. Après chaque épreuve vient un peu de facilité. Je souhaite de tout cœur que la tienne arrive bientôt.",

  "Note trois choses qui ont été bien dans ta semaine, même toutes petites : un sourire, un repas chaud, un message gentil. Les petites lumières comptent quand la journée est grise.",

  "Tu mérites la même douceur que celle que tu donnes aux autres. Aujourd'hui, parle-toi comme tu parlerais à une amie que tu aimes.",

  "Douze jours déjà ! Je veux que tu saches une chose : je ne t'écris pas par pitié, mais parce que tu comptes pour moi. Tu mérites qu'on pense à toi.",

  "Tu as le droit de dire non, de poser des limites, de protéger ton énergie. Ce n'est pas de l'égoïsme, c'est nécessaire pour tenir. Quelle chose peux-tu laisser de côté aujourd'hui ?",

  "Ta valeur ne dépend pas de ta situation. Ni de ce que tu as, ni de ce que les autres pensent, ni de ce que tu traverses. Elle est là, entière, depuis toujours.",

  "Écris ou appelle quelqu'un qui te fait du bien, même cinq minutes. Le soutien se nourrit de petits liens, et je veux en être un.",

  "Aujourd'hui, ne cherche pas à tout régler. Choisis une seule chose importante, fais-la, et laisse le reste à demain. Un pas après l'autre suffit.",

  "Tes rêves ne sont pas trop grands. Écris celui que tu gardes pour toi, puis le plus petit pas qui pourrait te rapprocher. Ta situation d'aujourd'hui n'est pas ton destin.",

  "Tes erreurs ne te définissent pas. Elles montrent que tu essaies, et c'est ce qui compte. Pardonne-toi une chose aujourd'hui.",

  "Ce que tu ressens est légitime : la fatigue, la colère, la tristesse, les doutes. Laisse-toi les ressentir, sans te juger. Ensuite, on respire, et on avance.",

  "Bouge un peu aujourd'hui : une courte marche, quelques étirements, de la musique. Le corps aide l'esprit à respirer.",

  "Il y a de la beauté dans ta façon d'être, imperfections comprises. Les gens qui t'aiment ne t'aiment pas malgré elles, mais avec elles. Moi, je t'aime comme tu es.",

  "Dans quelques jours, l'année se termine. Pense à ce que tu voudrais te souhaiter pour la suivante, et écris-le en une phrase. Garde-la précieusement.",

  "Tu avances, même quand tu as l'impression de faire du sur-place. Relis les messages des jours précédents : lequel t'a le plus touchée ? Garde-le près de toi.",

  "Demain, la page se tourne. Depuis 24 jours, je te répète la même chose de mille façons : tu comptes, tu es soutenue, tu n'es pas seule. Que les jours qui viennent te soient plus doux, inchallah. Je suis là, Taa. 💚 — Fierla",
];

const boosts = [
  "Tu es plus forte que ce que tu traverses.",
  "Ce n'est pas parce que c'est dur que tu échoues. C'est parce que tu avances.",
  "Tu comptes pour quelqu'un. Pour moi, en tout cas.",
  "Un jour à la fois. Aujourd'hui suffit.",
  "Tu as le droit de te reposer sans avoir tout réglé.",
  "Ta patience est une force que beaucoup n'ont pas.",
  "Tu n'es pas ce qui t'arrive. Tu es ce que tu choisis d'en faire.",
  "Respire un grand coup. Voilà. Tu as déjà fait le plus dur : continuer.",
  "Même les journées difficiles finissent par passer, inchallah.",
  "Tu es une bonne amie, et tu mérites qu'on soit là pour toi. Je le suis.",
  "Tu n'as pas à être parfaite pour mériter de la douceur.",
  "Demain est un nouveau jour, et tu seras toujours aussi précieuse.",
];

const boost = document.getElementById("boost");
const phraseBoost = document.getElementById("phrase-boost");
let dernierIndice = -1;
boost.addEventListener("click", function () {
  let indice;
  do {
    indice = Math.floor(Math.random() * boosts.length);
  } while (indice === dernierIndice);
  dernierIndice = indice;
  phraseBoost.textContent = boosts[indice];
});

for (let i = 1; i <= 24; i++) {
  const caseJour = document.createElement("div");

  caseJour.className = "caseJour";
  caseJour.textContent = i;
  calendrier.appendChild(caseJour);

  let dateCase = new Date(annee, 11, i);
  let estOuverte = maintenant >= dateCase;

  if (!estOuverte) {
    caseJour.classList.add("verrouillage");
  }
  caseJour.addEventListener("click", function () {
    let message;
    if (estOuverte) {
      message = messages[i - 1] || "Un message t'attend, reviens bientôt.";
    } else {
      message =
        "Pas encore, Taa 💚\nCe petit mot t'attend, il sera là à sa date.";
    }

    texteMessage.textContent = message;
    modal.classList.add("visible");
  });
}
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.remove("visible");
  }
});
boutonFermer.addEventListener("click", function () {
  modal.classList.remove("visible");
});
if (dateDuJour.getTime() === jourFinal.getTime()) {
  messageFinal.textContent =
    "Merci d'avoir ouvert ces 24 petits mots, Taa 💚\n\nAujourd'hui, il n'y a rien à ouvrir, seulement à retenir : tu es une bonne amie, tu es forte, et tu n'es pas seule.\n\nQue les jours qui viennent te soient plus doux, inchallah.\n\n— Fierla";
} else if (dateDuJour > jourFinal && dateDuJour < nouvelAn) {
  messageFinal.textContent =
    "Le calendrier est terminé, mais les petits mots, eux, restent.\n\nToutes les cases sont ouvertes : reviens relire celui dont tu as besoin, aussi souvent que tu veux. 💚";
} else if (dateDuJour >= nouvelAn) {
  messageFinal.textContent =
    "Une nouvelle année commence, Taa.\n\nJe te la souhaite douce, apaisée et pleine de belles surprises. Quoi qu'elle apporte, je serai là.\n\nBonne année ! 🎉\n\n— Fierla";
} else {
  messageFinal.textContent = "Un petit mot t'attend chaque jour. 💚";
}
