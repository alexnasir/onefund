/**
 * Migration: Users, Roles, Permissions
 */
exports.up = async (knex) => {
  await knex.schema.createTable('roles', (t) => {
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.string('name', 50).notNullable().unique();
    t.string('description', 255);
    t.timestamps(true, true);
  });

  await knex.schema.createTable('permissions', (t) => {
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.string('name', 100).notNullable().unique(); // e.g. orders:read
    t.string('module', 50).notNullable();
    t.string('action', 50).notNullable();
    t.timestamps(true, true);
  });

  await knex.schema.createTable('role_permissions', (t) => {
    t.uuid('role_id').references('id').inTable('roles').onDelete('CASCADE');
    t.uuid('permission_id').references('id').inTable('permissions').onDelete('CASCADE');
    t.primary(['role_id', 'permission_id']);
  });

  await knex.schema.createTable('users', (t) => {
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.string('name', 100).notNullable();
    t.string('email', 255).notNullable().unique();
    t.string('password_hash', 255).notNullable();
    t.uuid('role_id').references('id').inTable('roles').onDelete('SET NULL');
    t.string('avatar_url', 500);
    t.boolean('is_active').defaultTo(true);
    t.boolean('email_verified').defaultTo(false);
    t.string('reset_password_token', 255);
    t.timestamp('reset_password_expires');
    t.string('refresh_token', 500);
    t.json('notification_preferences').defaultTo('{}');
    t.string('theme_preference', 20).defaultTo('light');
    t.timestamps(true, true);
    t.index(['email']);
    t.index(['role_id']);
  });
};

exports.down = async (knex) => {
  await knex.schema.dropTableIfExists('users');
  await knex.schema.dropTableIfExists('role_permissions');
  await knex.schema.dropTableIfExists('permissions');
  await knex.schema.dropTableIfExists('roles');
};
