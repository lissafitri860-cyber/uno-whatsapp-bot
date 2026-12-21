
const { handleCommand } = require("./index");

const group = "grup-uno";
const player1 = "Ziffa";
const player2 = "Teman";

console.log(handleCommand(group, player1, ".uno"));
console.log(handleCommand(group, player2, ".join"));
console.log(handleCommand(group, player1, ".start"));

console.log("\nKartu Ziffa:");
console.log(handleCommand(group, player1, ".kartu"));
