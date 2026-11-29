CREATE TABLE species_caution_kinds (
  id TEXT PRIMARY KEY,
  position INTEGER NOT NULL UNIQUE
);

INSERT INTO species_caution_kinds (id, position) VALUES ('where', 1), ('when', 2), ('why', 3), ('encounter', 4);

CREATE TABLE species_caution (
  species_id TEXT NOT NULL REFERENCES species (id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES locales (code),
  kind_id TEXT NOT NULL REFERENCES species_caution_kinds (id),
  title TEXT NOT NULL CHECK (length(title) > 0),
  body TEXT NOT NULL CHECK (length(body) > 0),
  PRIMARY KEY (species_id, locale, kind_id)
);
