import { Knex } from 'knex';

export async function up(knex: Knex) {
  await knex.schema.createTable('users', t => {
    t.increments('id').primary();
    t.string('email').unique().notNullable();
    t.string('username').unique().notNullable();
    t.string('password_hash').notNullable();
    t.text('bio').nullable();
    t.string('image').nullable();
    t.timestamps(true, true);
  });

  await knex.schema.createTable('articles', t => {
    t.increments('id').primary();
    t.string('slug').unique().notNullable();
    t.string('title').notNullable();
    t.string('description').notNullable();
    t.text('body').notNullable();
    t.specificType('tag_list', 'text[]').defaultTo('{}');
    t.integer('author_id').references('id').inTable('users').onDelete('CASCADE');
    t.timestamps(true, true);
  });

  await knex.schema.createTable('comments', t => {
    t.increments('id').primary();
    t.text('body').notNullable();
    t.integer('article_id').references('id').inTable('articles').onDelete('CASCADE');
    t.integer('author_id').references('id').inTable('users');
    t.timestamps(true, true);
  });

  await knex.schema.createTable('follows', t => {
    t.integer('follower_id').references('id').inTable('users').onDelete('CASCADE');
    t.integer('following_id').references('id').inTable('users').onDelete('CASCADE');
    t.primary(['follower_id', 'following_id']);
  });

  await knex.schema.createTable('favorites', t => {
    t.integer('user_id').references('id').inTable('users').onDelete('CASCADE');
    t.integer('article_id').references('id').inTable('articles').onDelete('CASCADE');
    t.primary(['user_id', 'article_id']);
  });
}

export async function down(knex: Knex) {
  await knex.schema.dropTableIfExists('favorites');
  await knex.schema.dropTableIfExists('follows');
  await knex.schema.dropTableIfExists('comments');
  await knex.schema.dropTableIfExists('articles');
  await knex.schema.dropTableIfExists('users');
}
