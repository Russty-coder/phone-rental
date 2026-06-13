import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import db from "./db.js";
import { createToken, verify } from "./auth.js";

const app = express();
app.use(cors());
app.use(express.json());

/* DEFAULT USERS */
const adminPass = bcrypt.hashSync("admin123", 10);
db.run(
  "INSERT OR IGNORE INTO users (id, username, password, role) VALUES (1,'admin',?,'admin')",
  [adminPass]
);

/* LOGIN (ADMIN + MOBILE USERS) */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.get("SELECT * FROM users WHERE username=?", [username], (err, user) => {
    if (!user) return res.status(401).json({ error: "No user" });

    const ok = bcrypt.compareSync(password, user.password);
    if (!ok) return res.status(401).json({ error: "Wrong password" });

    const token = createToken(user);
    res.json({ token, role: user.role });
  });
});

/* PHONES */
app.get("/phones", verify, (req, res) => {
  db.all("SELECT * FROM phones", (e, rows) => res.json(rows));
});

app.post("/phones", verify, (req, res) => {
  const { name, model } = req.body;
  db.run("INSERT INTO phones (name, model) VALUES (?,?)", [name, model]);
  res.json({ message: "Added" });
});

/* RENT */
app.post("/rent", verify, (req, res) => {
  const { phone_id, customer } = req.body;

  db.run(
    "INSERT INTO rentals (phone_id, customer, status, rent_date) VALUES (?,?,'active',date('now'))",
    [phone_id, customer]
  );

  db.run("UPDATE phones SET status='rented' WHERE id=?", [phone_id]);

  res.json({ message: "Rented" });
});

/* RETURN */
app.post("/return", verify, (req, res) => {
  const { rental_id, phone_id } = req.body;

  db.run("UPDATE rentals SET status='returned' WHERE id=?", [rental_id]);
  db.run("UPDATE phones SET status='available' WHERE id=?", [phone_id]);

  res.json({ message: "Returned" });
});

app.listen(3000, () => console.log("API running on 3000"));