import { Knex } from 'knex';
import bcrypt from 'bcryptjs';

export async function seed(knex: Knex) {
  await knex('users').del();
  const hash = await bcrypt.hash('password123', 10);
  await knex('users').insert([
    { username: 'johndoe', email: 'john@example.com', password_hash: hash, bio: 'Full-stack developer' },
    { username: 'janedoe', email: 'jane@example.com', password_hash: hash, bio: 'UI/UX designer' },
  ]);
  const [john] = await knex('users').where({ username: 'johndoe' });
  await knex('articles').insert([
    { slug: 'getting-started-with-node', title: 'Getting Started with Node.js', description: 'A beginner guide', body: 'Node.js is a JavaScript runtime...', tag_list: ['nodejs', 'javascript'], author_id: john.id },
    { slug: 'react-best-practices', title: 'React Best Practices', description: 'Tips for React', body: 'React is a library for building UIs...', tag_list: ['react', 'frontend'], author_id: john.id },
  ]);
}
