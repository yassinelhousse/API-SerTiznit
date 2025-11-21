const express = require('express');
const { Pool} = require ('pg');




const app = express ();
const port = 3000;


// connect with dta base
const pool = new Pool({
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  host: process.env.PGHOST,
  port: process.env.PGPORT,
  database: process.env.PGDATABASE,
});
 app.use(express.json());
 app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
 });
//add a new artizan
 app.post('/artisans',async(req,res)=> {
    const {name, profession,email,phone,rating }= req.body;
    try{
      const result = await pool.query( 
         'INSERT INTO artisans (name, profession, email, phone, rating) VALUES ($1, $2, $3, $4, $5) RETURNING *',
         [name, profession, email, phone, rating]
      );
      res.status(201).json(result.rows[0]);
    }catch (error){
      console.error('Error inserting artisan:', error);
      res.status(500).json({ error: 'Internal server error' }
      )
    }
 });

 //shows all artizans

 app.get('/artisans', async (req, res) => {
      try {
         const result = await pool.query('SELECT * FROM artisans');
         res.status(200).json(result.rows);
      } catch (error) {
         res.status(500).json({ error: 'Internal server error' });
      }
 });

 //update artizan by id
 app.put('/artisans/:id', async (req, res) => {

      const { id } = req.params;
      const { name, profession, email, phone, rating } = req.body;
      try{
         const result = await pool.query(
            'UPDATE artisans SET name = $1, profession = $2, email = $3, phone = $4, rating = $5 WHERE id = $6 RETURNING *',
            [name, profession, email, phone, rating, id]
         );
         if (result.rows.length === 0) {
            res.status(404).json({ error: 'Artisan not found' });
         } else {
            res.status(200).json(result.rows[0]);
         }
      
      }catch (error) {
         res.status(500).json({ error: 'Internal server error' });

      }
 });

 //delete artizan by id

   app.delete('/artisans/:id', async (req, res) => {
      const { id } = req.params;
      try {
         const result = await pool.query('DELETE FROM artisans WHERE id = $1 RETURNING *', [id]);
         if (result.rows.length === 0) {
            res.status(404).json({ error: 'Artisans not found' });
         } else {
            res.status(200).json({ message: 'Artisans deleted successfully' });
         }
      }catch (error) {
         res.status(500).json({ error: 'Internal server error' });
      }
   });