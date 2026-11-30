import 'dotenv/config';
import express from 'express';
import connection from './config/connection.js';
import userRoutes from './routes/userRoutes.js'
import bookmarkRoutes from './routes/bookmarkRoutes.js';
connection
    .then(() => console.log('Connected to database successfully!'))
    .catch((e) => console.log(e));


const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use('/api/users',userRoutes)
app.use('/api/bookmarks', bookmarkRoutes)

app.listen(PORT, () => {
    console.log(`🌍 Now listening on localhost:${PORT}`)
});


