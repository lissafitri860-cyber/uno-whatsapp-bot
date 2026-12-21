
const games = {};

const COLORS = ["merah", "kuning", "hijau", "biru"];

function makeDeck() {
  const deck = [];

  for (const color of COLORS) {
    deck.push({ color, value: "0" });

    for (let n = 1; n <= 9; n++) {
      deck.push({ color, value: String(n) });
      deck.push({ color, value: String(n) });
    }
  }

  return deck.sort(() => Math.random() - 0.5);
}

function createGame(group, player) {
  if (games[group]) {
    return "Permainan sudah dibuat!";
  }

  games[group] = {
    players: [player],
    hands: {},
    deck: [],
    discard: [],
    turn: 0,
    started: false
  };

  return "🎴 Permainan UNO dibuat!\nKetik .join untuk bergabung.";
}

function joinGame(group, player) {
  const game = games[group];

  if (!game) return "Belum ada permainan.";
  if (game.started) return "Permainan sudah dimulai.";
  if (game.players.includes(player)) return "Kamu sudah bergabung.";
  if (game.players.length >= 10) return "Pemain maksimal 10 orang.";

  game.players.push(player);

  return "✅ " + player + " bergabung!";
}

function startGame(group) {
  const game = games[group];

  if (!game) return "Buat permainan dengan .uno dahulu.";
  if (game.started) return "Permainan sudah dimulai.";
  if (game.players.length < 2) {
    return "Minimal 2 pemain untuk bermain UNO.";
  }

  game.deck = makeDeck();

  for (const player of game.players) {
    game.hands[player] = game.deck.splice(0, 7);
  }

  game.discard.push(game.deck.pop());
  game.started = true;

  return "🎮 UNO DIMULAI!\n" +
    "Jumlah pemain: " + game.players.length +
    "\nKartu pertama: " +
    game.discard[0].color + " " +
    game.discard[0].value +
    "\nGiliran: " + game.players[0];
}

function getHand(group, player) {
  const game = games[group];

  if (!game || !game.started) {
    return "Permainan belum dimulai.";
  }

  if (!game.hands[player]) {
    return "Kamu belum bergabung.";
  }

  return game.hands[player]
    .map((card, i) =>
      (i + 1) + ". " + card.color + " " + card.value
    )
    .join("\n");
}

function playCard(group, player, number) {
  const game = games[group];

  if (!game || !game.started) {
    return "Permainan belum dimulai.";
  }

  const current = game.players[game.turn];

  if (current !== player) {
    return "Belum giliran kamu! Giliran: " + current;
  }

  const hand = game.hands[player];
  const index = Number(number) - 1;

  if (!Number.isInteger(index) || index < 0 || index >= hand.length) {
    return "Nomor kartu tidak ditemukan. Ketik .kartu";
  }

  const card = hand[index];
  const top = game.discard[game.discard.length - 1];

  if (card.color !== top.color && card.value !== top.value) {
    return "Kartu tidak cocok dengan kartu terakhir!";
  }

  game.discard.push(hand.splice(index, 1)[0]);

  if (hand.length === 0) {
    delete games[group];
    return "🏆 " + player + " MENANG UNO!";
  }

  game.turn = (game.turn + 1) % game.players.length;

  return "🃏 " + player + " memainkan " +
    card.color + " " + card.value +
    "\nGiliran berikutnya: " +
    game.players[game.turn];
}

function drawCard(group, player) {
  const game = games[group];

  if (!game || !game.started) {
    return "Permainan belum dimulai.";
  }

  if (game.players[game.turn] !== player) {
    return "Belum giliran kamu!";
  }

  if (game.deck.length === 0) {
    return "Kartu di tumpukan sudah habis.";
  }

  game.hands[player].push(game.deck.pop());

  game.turn = (game.turn + 1) % game.players.length;

  return "Kamu mengambil satu kartu.\n" +
    "Jumlah kartu: " + game.hands[player].length +
    "\nGiliran berikutnya: " +
    game.players[game.turn];
}

module.exports = {
  createGame,
  joinGame,
  startGame,
  getHand,
  playCard,
  drawCard
};
