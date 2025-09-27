require('dotenv').config();
const server = require('./presentation/server');
const { connectDB } = require('./config/db');

const PORT = process.env.PORT || 4000;

async function main() {
  await connectDB();
  server.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
}
main().catch(err => {
  console.error('Startup error', err);
  process.exit(1);
});
