require("dotenv").config;
const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js/dist/index.cjs");
const app = express();
app.use(cors());
app.use(express.json());
const port = process.env.PORT || 3000;

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY,
);

app.get("/sensores", async (req, res) => {
  const { data, error } = await supabase
    .from("sensores")
    .select("*")
    .order("id serial");
    if (error) return res.status(500).json(error);
    res.json(data);
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});