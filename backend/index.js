const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL接続設定
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'todo_app',
  charset: 'utf8mb4'
});

db.connect((err) => {
  if (err) {
    console.error('MySQL接続エラー:', err);
    return;
  }
  console.log('MySQL接続成功！');
});

// タスク追加API
app.post('/add', (req, res) => {
  const { title, description } = req.body;
  const sql = 'INSERT INTO tasks (title, description) VALUES (?, ?)';
  db.query(sql, [title, description], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send('タスクを追加しました');
  });
});

// タスク一覧取得API
app.get('/tasks', (req, res) => {
  db.query('SELECT * FROM tasks', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

//タスク削除API
app.delete('/task/:id', (req, res)=>{
    const {id} = req.params;
    db.query('DELETE FROM tasks WHERE id = ?', [id], (err, result) => {
        if(err) return res.status(500).send(err);
        res.send('タスクを削除しました');
    });
});

// サーバー起動
app.listen(3001, () => {
  console.log('APIサーバーが http://localhost:3001 で起動中');
});
