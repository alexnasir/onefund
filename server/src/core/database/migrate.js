const db = require('./knex');

async function migrate() {
  console.log('Running migrations...');
  await db.migrate.latest();
  console.log('Migrations complete.');
  process.exit(0);
}

migrate().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
