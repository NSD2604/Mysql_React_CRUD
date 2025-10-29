import express from 'express';
import cors from 'cors';
import mysql from 'mysql';
import axios from 'axios';

const app = express();
const PORT = 3300;

app.use(cors());
app.use(express.json());
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "sample"
});
app.post('/create', (req, res) => {
    console.log("Hii");
    console.log(req.body);
    const sql = "INSERT INTO student (`Name`,`Email`) VALUES (?)";
    const values=[
        req.body.name,
        req.body.email
    ]
    db.query(sql,[values], (err, result) => {
        if (err) {
            return res.json("Error");
        }   
 console.log("Done");
        return res.json(result);
    
})
 
});
app.put('/update/:id', (req, res) => {
    
    const sql = "update student set `Name`=?, `Email`=? where id=?";
    const values=[
        req.body.name,
        req.body.email
    ]
    const id=req.params.id;
    db.query(sql,[...values,id], (err, result) => {
        if (err) {
            return res.json("Error");
        }   
 console.log("Done");
        return res.json(result);
    
})
 
});
app.delete('/delete/:id', (req, res) => {
    
    const sql = "delete from student where id=?";
    const id=req.params.id;
    db.query(sql,[id], (err, result) => {
        if (err) {
            return res.json("Error");
        }   
 console.log("Done");
        return res.json(result);
    
})
 
});


app.get('/', (req, res) => {
    const sql = "SELECT * FROM student";
    db.query(sql, (err, result) => {
        if (err) return res.json("Error");
        return res.json(result);
    })})
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});