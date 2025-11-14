const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");
const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("Discord OAuth server is running!");
});

app.get("/auth/callback", async (req, res) => {
  const code = req.query.code;

  if (!code) return res.send("No code received!");

  const params = new URLSearchParams();
  params.append("client_id", "1438709059644690517");
  params.append("client_secret", "YOUR_CLIENT_SECRET");
  params.append("grant_type", "authorization_code");
  params.append("code", code);
  params.append("redirect_uri", "https://jejekingyt.github.io/Dashboard/callback.html");

  const tokenRes = await fetch("https://discord.com/api/oauth2/token", {
    method: "POST",
    body: params,
    headers: { "Content-Type": "application/x-www-form-urlencoded" }
  });

  const tokenData = await tokenRes.json();

  const userRes = await fetch("https://discord.com/api/users/@me", {
    headers: {
      Authorization: `Bearer ${tokenData.access_token}`
    }
  });

  const userData = await userRes.json();

  res.json(userData);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server running on port", port));
