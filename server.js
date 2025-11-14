const express = require("express");
const fetch = require("node-fetch");
const app = express();
const cors = require("cors");

app.use(cors());

app.get("/auth/callback", async (req, res) => {
  const code = req.query.code;

  if (!code) return res.send("No code received!");

  const params = new URLSearchParams();
  params.append("client_id", "1438709059644690517");
  params.append("client_secret", "7neQjlbFjrhYFa2p1oHDKl9PYASOAwla");
  params.append("grant_type", "authorization_code");
  params.append("code", code);
  params.append("redirect_uri", "https://jejekingyt.github.io/Dashboard/callback.html");

  const tokenRes = await fetch("https://discord.com/api/oauth2/token", {
    method: "POST",
    body: params,
    headers: { "Content-Type": "application/x-www-form-urlencoded" }
  });

  const tokenData = await tokenRes.json();
  console.log("Token Response:", tokenData);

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
