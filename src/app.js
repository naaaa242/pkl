const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use((req, res, next) => {
    const waktu = new Date().toLocaleString("id-ID");

    console.log(`[${waktu}] ${req.method} ${req.url}`);

    next();
});

const assetRoutes = require("./routes/asset.routes");

app.use("/assets", assetRoutes);

app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Endpoint tidak ditemukan"
    });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});