const express = require('express');
const hello_world = express();
const port = 3000;

hello_world.use(express.json());

hello_world.get('/', (req, res) => {
  res.send('Minha API está funcionando!');
});

hello_world.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
