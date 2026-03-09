CREATE TABLE IF NOT EXISTS students (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) UNIQUE NOT NULL,
  major      VARCHAR(100) NOT NULL,
  year       INTEGER NOT NULL CHECK (year BETWEEN 1 AND 5),
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO students (name, email, major, year) VALUES
  ('Amina Benali',     'amina.benali@edu.tn',     'Informatique',  3),
  ('Youssef Trabelsi', 'y.trabelsi@edu.tn',        'Mathématiques', 2),
  ('Sana Mrad',        'sana.mrad@edu.tn',          'Physique',      1),
  ('Karim Sfaxi',      'k.sfaxi@edu.tn',            'Informatique',  4),
  ('Ines Gharbi',      'ines.gharbi@edu.tn',         'Économie',      2),
  ('Omar Hamdi',       'o.hamdi@edu.tn',             'Génie Civil',   3),
  ('Rania Khelifi',    'rania.khelifi@edu.tn',       'Architecture',  5),
  ('Mehdi Jlassi',     'mehdi.jlassi@edu.tn',        'Informatique',  1)
ON CONFLICT (email) DO NOTHING;
