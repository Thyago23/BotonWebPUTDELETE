const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());   
app.use(cors());           

let posts = [
  { id: 1, nombre: "Tutorial de React", tipo: "post" },
  { id: 2, nombre: "Propuesta Temporal de TC39", tipo: "post" },
  { id: 3, nombre: "Nuevo Post", tipo: "post" }
];
let nextId = 4;

app.get('/api/posts', (req, res) => {
  res.json(posts);
});

app.post('/api/posts', (req, res) => {
  const { nombre, tipo } = req.body;
  if (!nombre || !tipo) {
    return res.status(400).json({ error: "Faltan campos obligatorios" });
  }
  const nuevo = { id: nextId++, nombre, tipo };
  posts.push(nuevo);
  res.status(201).json(nuevo); 
});

app.put('/api/posts/:id', (req, res) => {
  const id = parseInt(req.params.id); 
  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post no encontrado" });
  }

  const { nombre, tipo } = req.body;
  if (nombre) post.nombre = nombre;
  if (tipo) post.tipo = tipo;

  res.json(post); 
});

app.delete('/api/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = posts.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Post no encontrado" });
  }

  const deleted = posts.splice(index, 1);
  
  res.json({ mensaje: "Post eliminado", post: deleted[0] });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});