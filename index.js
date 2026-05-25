const express = require("express");
const app = express();

app.use(express.json());

const WEBHOOK_URL = "METS TON WEBHOOK DISCORD ICI";

app.post("/vote", async (req, res) => {

    const username = req.body.username || "Quelqu'un";

    await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            content: `🎉 ${username} a voté pour le serveur !`
        })
    });

    res.sendStatus(200);
});

app.listen(3000);
