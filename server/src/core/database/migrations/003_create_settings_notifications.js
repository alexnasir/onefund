/**
 * Migration: Settings, Notifications, Audit Logs
 */
exports.up = async (knex) => {
  await knex.schema.createTable('notifications', (t) => {
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    t.string('title', 255).notNullable();
    t.text('body');
    t.string('type', 50).defaultTo('info'); // info | warning | success | error
    t.boolean('is_read').defaultTo(false);
    t.json('metadata').defaultTo('{}');
    t.timestamps(true, true);
    t.index(['user_id', 'is_read']);
  });

  await knex.schema.createTable('audit_logs', (t) => {
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.uuid('user_id').references('id').inTable('users').onDelete('SET NULL');
    t.string('action', 100).notNullable();
    t.string('module', 50).notNullable();
    t.string('entity_id', 255);
    t.json('before').defaultTo('{}');
    t.json('after').defaultTo('{}');
    t.string('ip_address', 45);
    t.timestamp('created_at').defaultTo(knex.fn.now());
    t.index(['user_id']);
    t.index(['module', 'action']);
    t.index(['created_at']);
  });
};

exports.down = async (knex) => {
  await knex.schema.dropTableIfExists('audit_logs');
  await knex.schema.dropTableIfExists('notifications');
};
