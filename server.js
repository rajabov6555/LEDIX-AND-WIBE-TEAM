require("dotenv").config();
const express = require("express");
const multer = require("multer");
const axios = require("axios");
const fs = require("fs");
const FormData = require("form-data");

const app = express();
const upload = multer({ dest: "uploads/" });

app.use(express.static("public"));
app.use(express.json());

app.post("/register", upload.single("photo"), async (req, res) => {

    const { fullname, age, youtube, address, commit, team } = req.body;

    const text = `
📌 YANGI ARIZA

🏷 TEAM: ${team}
👤 Ism: ${fullname}
🎂 Yosh: ${age}
📺 YouTube: ${youtube}
📍 Manzil: ${address || "yo'q"}
❓ Majburiyat: ${commit || "yo'q"}
`;

    try {

        // TEXT yuborish
        await axios.post(
            `https://api.telegram.org/bot${process.env.TOKEN}/sendMessage`,
            {
                chat_id: process.env.CHANNEL_ID,
                text: text
            }
        );

        if (req.file) {

            const form = new FormData();
            form.append("chat_id", process.env.CHANNEL_ID);
            form.append("photo", fs.createReadStream(req.file.path));

            await axios.post(
                `https://api.telegram.org/bot${process.env.TOKEN}/sendPhoto`,
                form,
                { headers: form.getHeaders() }
            );

            fs.unlinkSync(req.file.path);
        }

        res.json({ success: true });

    } catch (err) {
        console.log("XATOLIK:", err.response?.data || err.message);
        res.status(500).json({ error: "Yuborishda xatolik" });
    }
});

app.listen(3000, () => console.log("🚀 Server 3000-portda ishlayapti"));