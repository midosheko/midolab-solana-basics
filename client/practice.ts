// MidoLab | Lesson 1 | Simulation only. No wallet or blockchain.
const minted = 100;  // Mint = create new tokens
const sent = 25;     // Transfer = move existing tokens

let mido = minted;
let friend = 0;
console.log("SIMULATION ONLY | No wallet | No SOL");
console.log("1. Mint", minted, "| Mido", mido, "| Friend", friend);

if (!Number.isSafeInteger(sent) || sent < 0 || sent > mido) {
  throw new Error("Enter a whole amount between 0 and " + mido);
}
mido -= sent;
friend += sent;
console.log("2. Send", sent, "| Mido", mido, "| Friend", friend);

const total = mido + friend;
if (total !== minted) throw new Error("Supply mismatch");
console.log("3. Total supply", total, "| Unchanged after transfer");
