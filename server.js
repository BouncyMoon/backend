const express = require("express");
const { createClient } = require("@supabase/supabase-js");

const app = express();

// Create Supabase client
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Test route to check DB connection
app.get("/test-db", async (req, res) => {
  const { data, error } = await supabase.from("users").select("*").limit(1);

  if (error) {
    return res.status(500).send("Database connection failed: " + error.message);
  }

  res.send("Database connection successful! Here is sample data: " + JSON.stringify(data));
});

// Default route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.listen(3000, () => console.log("Server running on port 3000"));
