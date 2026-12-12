// Client
const version = await pg.connection.getVersion();
console.log("Cluster version:", version["solana-core"]);
