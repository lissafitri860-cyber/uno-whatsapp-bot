
const games = {};

const colors = ["merah", "kuning", "hijau", "biru"];

function createDeck() {
  const deck = [];

  for (const color of colors) {
    for (let n = 0; n <= 9; n++) {
      deck.push({ color, value: String(n) });
      if (n > 0) deck.push({ color, value: String(n) });
    }
  }

  return deck.sort(() => Math.random() - 0.5);
}

function startUno(group, players) {
  const deck = createDeck();

  games[group] = {
    players: players.map(name => ({
      name,
      cards: deck.splice(0, 7)
    })),
    deck,
    discard: [deck.pop()],
    turn: 0
  };

  return "🎴 Permainan UNO dimulai!\n" +
    players.map(p => "👤 " + p).join("\n") +
    "\n\nKartu pertama: " +
    games[group].discard[0].color + " " +
    games[group].discard[0].value;
}

function getGame(group) {
  return games[group] || null;
}

function drawCard(group, player) {
  const game = getGame(group);
  if (!game) return "Belum ada permainan UNO.";

  const person = game.players.find(p => p.name === player);
  if (!person) return "Kamu belum bergabung.";

  if (!game.deck.length) return "Kartu sudah habis.";

  person.cards.push(game.deck.pop());

  return "Kamu mengambil satu kartu. Jumlah kartu: " +
    person.cards.length;
}

module.exports = {
  startUno,
  getGame,
  drawCard
};
