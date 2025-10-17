import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import pg from "pg";

const app = express();

app.use(express.json());

dotenv.config();

app.use(cors());

const db = new pg.Pool({
  connectionString: process.env.DB_CONN,
});

app.get("/posts", async (req, res) => {
  const posts = (await db.query("select * from posts")).rows;
  res.json(posts);
});

app.post("/posts", async (req, res) => {
  const body = req.body;

  const title = req.body.title;
  const content = req.body.content;
  const categoryid = req.body.category_id;
  console.log(req.body);

  const data = await db.query(
    `INSERT INTO posts (title,content,category_id) VALUES ($1, $2,$3)`,
    [title, content, categoryid]
  );

  res.json({ status: "Posts inserted into database" });
});

//Query to database
app.get("/posts/:id", async (req, res) => {
  const id = req.params.id;
  const post = (await db.query("select * from posts where id= $1", [id]))
    .rows[0];
  res.json(post);
});
app.listen(8080, () => {
  console.log("Server started on http://localhost:8080");
});
