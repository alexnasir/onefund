/**
 * Migration: Customers, Orders, Order Items, Products
 */
exports.up = async (knex) => {
  await knex.schema.createTable('customers', (t) => {
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.string('name', 100).notNullable();
    t.string('email', 255).unique();
    t.string('phone', 20);
    t.text('address');
    t.string('avatar_url', 500);
    t.boolean('is_active').defaultTo(true);
    t.timestamps(true, true);
    t.index(['email']);
    t.index(['name']);
  });

  await knex.schema.createTable('products', (t) => {
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.string('name', 200).notNullable();
    t.text('description');
    t.decimal('price', 12, 2).notNullable();
    t.integer('stock').defaultTo(0);
    t.string('sku', 100).unique();
    t.boolean('is_active').defaultTo(true);
    t.timestamps(true, true);
    t.index(['sku']);
  });

  await knex.schema.createTable('orders', (t) => {
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.string('order_number', 50).notNullable().unique();
    t.uuid('customer_id').references('id').inTable('customers').onDelete('SET NULL');
    t.uuid('created_by').references('id').inTable('users').onDelete('SET NULL');
    t.enum('status', ['pending', 'processing', 'delivered', 'cancelled']).defaultTo('pending');
    t.decimal('subtotal', 12, 2).defaultTo(0);
    t.decimal('tax', 12, 2).defaultTo(0);
    t.decimal('total', 12, 2).defaultTo(0);
    t.text('notes');
    t.timestamps(true, true);
    t.index(['status']);
    t.index(['customer_id']);
    t.index(['order_number']);
    t.index(['created_at']);
  });

  await knex.schema.createTable('order_items', (t) => {
    t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    t.uuid('order_id').references('id').inTable('orders').onDelete('CASCADE');
    t.uuid('product_id').references('id').inTable('products').onDelete('SET NULL');
    t.string('product_name', 200).notNullable(); // snapshot at time of order
    t.decimal('unit_price', 12, 2).notNullable();
    t.integer('quantity').notNullable();
    t.decimal('total', 12, 2).notNullable();
    t.timestamps(true, true);
    t.index(['order_id']);
  });
};

exports.down = async (knex) => {
  await knex.schema.dropTableIfExists('order_items');
  await knex.schema.dropTableIfExists('orders');
  await knex.schema.dropTableIfExists('products');
  await knex.schema.dropTableIfExists('customers');
};
