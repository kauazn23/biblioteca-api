import 'dotenv/config';
import app from './app.js';
import { conectar, desconectar } from './config/database.js';

await conectar();

const servidor = app.listen(3000, () => {
  console.log('API em http://localhost:3000');
});

async function encerrar() {
  servidor.close(async () => {
    await desconectar();
    process.exit(0);
  });
}

process.on('SIGINT', encerrar);
process.on('SIGTERM', encerrar);