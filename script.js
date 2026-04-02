const player = document.getElementById("player");
const container = document.getElementById("channels-list");

// LISTE DES 20 CHAÎNES
const channels = [
  { name: "Chaîne 1", link: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" },
  { name: "Chaîne 2", link: "https://test-streams.mux.dev/test_001/stream.m3u8" },
  { name: "Chaîne 3", link: "https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8" },

  // AJOUTE JUSQU'À 20
  { name: "Chaîne 4", link: "lien4" },
  { name: "Chaîne 5", link: "lien5" },
  { name: "Chaîne 6", link: "lien6" },
  { name: "Chaîne 7", link: "lien7" },
  { name: "Chaîne 8", link: "lien8" },
  { name: "Chaîne 9", link: "lien9" },
  { name: "Chaîne 10", link: "lien10" },
  { name: "Chaîne 11", link: "lien11" },
  { name: "Chaîne 12", link: "lien12" },
  { name: "Chaîne 13", link: "lien13" },
  { name: "Chaîne 14", link: "lien14" },
  { name: "Chaîne 15", link: "lien15" },
  { name: "Chaîne 16", link: "lien16" },
  { name: "Chaîne 17", link: "lien17" },
  { name: "Chaîne 18", link: "lien18" },
  { name: "Chaîne 19", link: "lien19" },
  { name: "Chaîne 20", link: "lien20" }
];

// GÉNÉRATION AUTOMATIQUE DES BOUTONS
channels.forEach(channel => {
  const btn = document.createElement("button");
  btn.textContent = channel.name;
  btn.classList.add("channel-btn");

  btn.onclick = () => {
    player.src = channel.link;
  };

  container.appendChild(btn);
});
