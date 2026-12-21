
const {
  createGame,
  joinGame,
  startGame,
  getHand,
  playCard,
  drawCard
} = require("./game");

const commands = {
  ".uno": (group, player) => createGame(group, player),
  ".join": (group, player) => joinGame(group, player),
  ".start": (group) => startGame(group),
  ".kartu": (group, player) => getHand(group, player),
  ".play": (group, player, args) =>
    playCard(group, player, args[0]),
  ".ambil": (group, player) => drawCard(group, player)
};

function handleCommand(group, player, message) {
  const parts = message.trim().split(/\s+/);
  const command = parts.shift().toLowerCase();

  if (!commands[command]) {
    return null;
  }

  return commands[command](group, player, parts);
}

module.exports = { handleCommand };

console.log("UNO game command system ready!");
