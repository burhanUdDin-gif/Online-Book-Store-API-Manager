// APP.JS FILE

import express from "express";
import { router } from './routes/books.js'
const app = express();
app.use(express.json());

app.use('/books', router);


app.listen(3000, () => {
    console.log('running on port 3000');
})