const express = require('express');
const app = express();

// Abilita CORS per permettere a freeCodeCamp di testare la tua API
const cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 }));

// Route principale del microservizio
app.get('/api/:date?', (req, res) => {
  let dateStr = req.params.date;
  let date;

  // Se il parametro è vuoto, restituisce la data/ora corrente
  if (!dateStr) {
    date = new Date();
  } else {
    // Se la stringa è composta solo da numeri, la converte in numero (timestamp in millisecondi)
    if (/^\d+$/.test(dateStr)) {
      date = new Date(parseInt(dateStr));
    } else {
      date = new Date(dateStr);
    }
  }

  // Verifica se la data è valida
  if (date.toString() === 'Invalid Date') {
    return res.json({ error: "Invalid Date" });
  }

  // Restituisce l'oggetto JSON richiesto
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// Avvia il server sulla porta 3000
const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
