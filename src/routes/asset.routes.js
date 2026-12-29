const express = require("express");
const router = express.Router();

const {
    getAllAssets,
    getAssetById,
    createAsset,
    updateAsset,
    deleteAsset
} = require("../controllers/asset.controller");

// seluruh data
router.get("/", getAllAssets);

// data berdasarkan ID
router.get("/:id", getAssetById);

// menambahkan data
router.post("/", createAsset);

// mengubah data
router.patch("/:id", updateAsset);

// menghapus data
router.delete("/:id", deleteAsset);

module.exports = router;