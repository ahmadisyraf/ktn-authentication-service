DROP TABLE IF EXISTS allowed_origin;

CREATE TABLE
    allowed_origin (
        id INTEGER PRIMARY KEY,
        origin TEXT NOT NULL UNIQUE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

INSERT INTO
    allowed_origin (origin)
VALUES
    ('http://localhost:3000');

DROP TABLE IF EXISTS client_id;

CREATE TABLE
    client_id (
        id INTEGER PRIMARY KEY,
        client_id TEXT NOT NULL UNIQUE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

INSERT INTO
    client_id (client_id)
VALUES
    ('ec5234b4-a97a-4f87-a6cd-e8d8e2bc93fa');

DROP TABLE IF EXISTS secret_key;

CREATE TABLE
    secret_key (
        id INTEGER PRIMARY KEY,
        secret_key TEXT NOT NULL UNIQUE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

INSERT INTO
    secret_key (secret_key)
VALUES
    ('3e302c65-de49-47d2-8ad8-5c5796457015');