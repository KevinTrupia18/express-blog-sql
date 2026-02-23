

const express = require('express');
const app = express();
const port = 3000;
const postsRouter = require('./routers/posts.js');


require('./data/db.js');

// Middleware per i file statici
app.use(express.static('public'));


// Rotta principale per i post
app.use('/posts', postsRouter);

app.listen(port, () => {
    console.log(`Server in ascolto su http://localhost:${port}`);
});