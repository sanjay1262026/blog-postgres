const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const app = express();
const pool = new Pool({ connectionString: 'postgresql://user:pass@localhost/blog' });
app.use(cors()); app.use(express.json());
app.get('/', (req, res) => res.send('PostgreSQL Blog API'));
app.listen(5000, () => console.log('PostgreSQL server on 5000'));
