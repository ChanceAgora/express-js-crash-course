import express from 'express';

const app = express();

app.get('/', (req, res) => {
  res.send({ message: 'This is the message.' });
})

app.listen(8000);
