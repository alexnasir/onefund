/**
 * UserModel — raw DB row shape (maps 1:1 with the `users` table).
 * Not exposed to the client; use UserMapper to convert to domain entity or DTO.
 */
const USER_TABLE = 'users';
const ROLE_TABLE = 'roles';

module.exports = { USER_TABLE, ROLE_TABLE };
