const db = require('./knex');
const bcrypt = require('bcryptjs');
const env = require('../config/env');

async function seed() {
  console.log('Seeding database...');

  // Roles
  const [adminRole] = await db('roles')
    .insert({ name: 'admin', description: 'Full system access' })
    .onConflict('name').merge()
    .returning('id');

  await db('roles')
    .insert({ name: 'manager', description: 'Manage orders and customers' })
    .onConflict('name').ignore();

  await db('roles')
    .insert({ name: 'viewer', description: 'Read-only access' })
    .onConflict('name').ignore();

  // Permissions
  const modules = ['orders', 'customers', 'reports', 'settings', 'users'];
  const actions = ['read', 'create', 'update', 'delete'];
  const permissions = modules.flatMap((m) =>
    actions.map((a) => ({ name: `${m}:${a}`, module: m, action: a }))
  );
  await db('permissions').insert(permissions).onConflict('name').ignore();

  // Assign all permissions to admin
  const allPerms = await db('permissions').select('id');
  const adminRoleId = typeof adminRole === 'object' ? adminRole.id : adminRole;
  await db('role_permissions')
    .insert(allPerms.map((p) => ({ role_id: adminRoleId, permission_id: p.id })))
    .onConflict(['role_id', 'permission_id']).ignore();

  // Admin user
  const hash = await bcrypt.hash('Admin@1234', env.bcryptRounds);
  await db('users').insert({
    name: 'System Admin',
    email: 'admin@onefund.co.ke',
    password_hash: hash,
    role_id: adminRoleId,
    is_active: true,
    email_verified: true,
  }).onConflict('email').ignore();

  // Sample customers
  const customers = [
    { name: 'Jane Wambui', email: 'jane@example.com', phone: '+254700000001' },
    { name: 'Brian Otieno', email: 'brian@example.com', phone: '+254700000002' },
    { name: 'Mary Njeri', email: 'mary@example.com', phone: '+254700000003' },
    { name: 'David Kamau', email: 'david@example.com', phone: '+254700000004' },
    { name: 'Grace Achieng', email: 'grace@example.com', phone: '+254700000005' },
  ];
  await db('customers').insert(customers).onConflict('email').ignore();

  console.log('Seeding complete.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
