const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

app.get('/', (_req, res) => {
  res.send('LittleOrder: App Hosting funcionando 🚀');
});

app.listen(PORT, () => console.log(`Servidor escuchando en ${PORT}`));
