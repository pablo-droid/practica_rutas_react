Para probarlo en local, usar mi otro repo: practica_postgresql

Faltan validaciones en el frontend, y ensenar errores

SQL:

CREATE TABLE IF NOT EXISTS services (
  id SERIAL PRIMARY KEY,
  "name" VARCHAR(150) NOT NULL,
  description TEXT DEFAULT 'No hay descripcion.'
);

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  "name" VARCHAR(150) NOT NULL,
  description TEXT DEFAULT 'No hay descripcion.',
  price FLOAT,
  filename TEXT NOT NULL,
  originalname TEXT,
  mimetype TEXT,
  size INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  "name" VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  "password" VARCHAR(255) NOT NULL,
  "role" VARCHAR(100) DEFAULT 'user'
);

--update users set "role" = 'admin' where email = 'admin@admin.com';
--truncate table users;
--delete from users where "name" = 'pepe';
select * from users;