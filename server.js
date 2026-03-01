const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/AutoGK", (req, res) => {
    res.redirect("https://pastebin.com/raw/F3DvHPs3");
});

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
