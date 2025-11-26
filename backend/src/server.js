const express = require('express');
const cors = require('cors');
const connection = require('./db');
require('dotenv').config();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '..', '..', 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', '..', 'public', 'index.html'));
});

app.get('/index', (req, res) => {
  res.sendFile(path.join(__dirname, '..', '..', 'public', 'index.html'));
});

/* ============================================================
   CRUD ALUMNOS (tabla: alumnos)
   columnas: registro, nombre, apaterno, amaterno, grupo
   ============================================================ */
app.post('/api/alumnos', (req, res) => {
  const { registro, nombre, apaterno, amaterno, grupo } = req.body;
  const query =
    'INSERT INTO alumnos (registro, nombre, apaterno, amaterno, grupo) VALUES (?, ?, ?, ?, ?)';
  connection.query(
    query,
    [registro, nombre, apaterno, amaterno, grupo],
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });

      res.status(201).json({ registro, nombre, apaterno, amaterno, grupo });
    }
  );
});

app.get('/api/alumnos', (req, res) => {
  connection.query('SELECT * FROM alumnos', (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });

    res.status(200).json(results);
  });
});

app.put('/api/alumnos/:registro', (req, res) => {
  const { registro } = req.params;
  const { nombre, apaterno, amaterno, grupo } = req.body;

  const query =
    'UPDATE alumnos SET nombre=?, apaterno=?, amaterno=?, grupo=? WHERE registro=?';
  connection.query(
    query,
    [nombre, apaterno, amaterno, grupo, registro],
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.affectedRows === 0)
        return res.status(404).json({ error: 'Alumno not found' });

      res.json({ message: 'Alumno actualizado' });
    }
  );
});

app.delete('/api/alumnos/:registro', (req, res) => {
  const { registro } = req.params;

  connection.query(
    'DELETE FROM alumnos WHERE registro=?',
    [registro],
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.affectedRows === 0)
        return res.status(404).json({ error: 'Alumno not found' });

      res.json({ message: 'Alumno eliminado' });
    }
  );
});

/* ============================================================
   CRUD MATERIAS (tabla: materias)
   columnas: id_materia, materia, profesor, noAlumnos
   ============================================================ */
app.post('/api/materias', (req, res) => {
  const { materia, profesor, noAlumnos } = req.body;

  const query =
    'INSERT INTO materias (materia, profesor, noAlumnos) VALUES (?, ?, ?)';
  connection.query(
    query,
    [materia, profesor, noAlumnos || 0],
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });

      res.status(201).json({
        id_materia: results.insertId,
        materia,
        profesor,
        noAlumnos: noAlumnos || 0,
      });
    }
  );
});

app.get('/api/materias', (req, res) => {
  connection.query('SELECT * FROM materias', (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

app.put('/api/materias/:id_materia', (req, res) => {
  const { id_materia } = req.params;
  const { materia, profesor, noAlumnos } = req.body;

  const query =
    'UPDATE materias SET materia=?, profesor=?, noAlumnos=? WHERE id_materia=?';

  connection.query(
    query,
    [materia, profesor, noAlumnos, id_materia],
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.affectedRows === 0)
        return res.status(404).json({ error: 'Materia not found' });

      res.json({ message: 'Materia actualizada' });
    }
  );
});

app.delete('/api/materias/:id_materia', (req, res) => {
  const { id_materia } = req.params;

  connection.query(
    'DELETE FROM materias WHERE id_materia=?',
    [id_materia],
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.affectedRows === 0)
        return res.status(404).json({ error: 'Materia not found' });

      res.json({ message: 'Materia eliminada' });
    }
  );
});

/* ============================================================
   CRUD NOTAS (tabla: notas)
   columnas: id_notas, registro, id_materia, nota
   ============================================================ */
app.post('/api/notas', (req, res) => {
  const { registro, id_materia, nota } = req.body;

  const query =
    'INSERT INTO notas (registro, id_materia, nota) VALUES (?, ?, ?)';

  connection.query(query, [registro, id_materia, nota], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });

    res.status(201).json({
      id_nota: results.insertId,
      registro,
      id_materia,
      nota,
    });
  });
});

app.get('/api/notas', (req, res) => {
  connection.query('SELECT * FROM notas', (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

app.put('/api/notas/:id_nota', (req, res) => {
  const { id_nota } = req.params;
  const { registro, id_materia, nota } = req.body;

  const query =
    'UPDATE notas SET registro=?, id_materia=?, nota=? WHERE id_notas=?';

  connection.query(
    query,
    [registro, id_materia, nota, id_nota],
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.affectedRows === 0)
        return res.status(404).json({ error: 'Nota not found' });

      res.json({ message: 'Nota actualizada' });
    }
  );
});

app.delete('/api/notas/:id_nota', (req, res) => {
  const { id_nota } = req.params;

  connection.query(
    'DELETE FROM notas WHERE id_notas=?',
    [id_nota],
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.affectedRows === 0)
        return res.status(404).json({ error: 'Nota not found' });

      res.json({ message: 'Nota eliminada' });
    }
  );
});

/* ============================================================
   PROMEDIOS → ahora usando la tabla: notas
   columna de calificación se llama: nota
   ============================================================ */
app.get('/api/promedios/:registro', (req, res) => {
  const { registro } = req.params;
  const query =
    'SELECT AVG(nota) AS promedio FROM notas WHERE registro = ?';

  connection.query(query, [registro], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });

    res.json({ promedio: results[0].promedio });
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
