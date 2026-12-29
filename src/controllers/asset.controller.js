const assets = require("../data/assets");

// GET seluruh data dan filter
const getAllAssets = (req, res) => {
    let result = assets;

    const { category, condition } = req.query;

    if (category) {
        result = result.filter(asset =>
            asset.category.toLowerCase() === category.toLowerCase()
        );
    }

    if (condition) {
        result = result.filter(asset =>
            asset.condition.toLowerCase() === condition.toLowerCase()
        );
    }

    res.status(200).json({
        status: "success",
        data: result
    });
};

// GET data berdasarkan ID
const getAssetById = (req, res) => {
    const id = Number(req.params.id);

    const asset = assets.find(item => item.id === id);

    if (!asset) {
        return res.status(404).json({
            status: "error",
            message: "Data barang tidak ditemukan"
        });
    }

    res.status(200).json({
        status: "success",
        data: asset
    });
};

// POST menambahkan data
const createAsset = (req, res) => {
    const { id, name, category, price, stock, condition } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            status: "error",
            message: "ID harus berupa angka bulat positif"
        });
    }

    if (assets.some(asset => asset.id === id)) {
        return res.status(400).json({
            status: "error",
            message: "ID barang sudah digunakan"
        });
    }

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            status: "error",
            message: "Nama barang wajib diisi"
        });
    }

    if (typeof category !== "string" || !category.trim()) {
        return res.status(400).json({
            status: "error",
            message: "Kategori wajib diisi"
        });
    }

    if (typeof price !== "number" || !Number.isFinite(price) || price < 0) {
        return res.status(400).json({
            status: "error",
            message: "Harga harus berupa angka dan minimal 0"
        });
    }

    if (!Number.isInteger(stock) || stock < 0) {
        return res.status(400).json({
            status: "error",
            message: "Stok harus berupa angka bulat dan minimal 0"
        });
    }

    if (typeof condition !== "string" || !condition.trim()) {
        return res.status(400).json({
            status: "error",
            message: "Kondisi barang wajib diisi"
        });
    }

    const newAsset = {
        id,
        name: name.trim(),
        category: category.trim(),
        price,
        stock,
        condition: condition.trim()
    };

    assets.push(newAsset);

    res.status(201).json({
        status: "success",
        message: "Data barang berhasil ditambahkan",
        data: newAsset
    });
};

// PATCH mengubah data
const updateAsset = (req, res) => {
    const id = Number(req.params.id);

    const asset = assets.find(item => item.id === id);

    if (!asset) {
        return res.status(404).json({
            status: "error",
            message: "Data barang tidak ditemukan"
        });
    }

    const updates = req.body;

    if (Object.prototype.hasOwnProperty.call(updates, "id")) {
        return res.status(400).json({
            status: "error",
            message: "ID barang tidak boleh diubah"
        });
    }

    if (Object.prototype.hasOwnProperty.call(updates, "name")) {
        if (typeof updates.name !== "string" || !updates.name.trim()) {
            return res.status(400).json({
                status: "error",
                message: "Nama barang wajib berupa teks dan tidak boleh kosong"
            });
        }
        updates.name = updates.name.trim();
    }

    if (Object.prototype.hasOwnProperty.call(updates, "category")) {
        if (typeof updates.category !== "string" || !updates.category.trim()) {
            return res.status(400).json({
                status: "error",
                message: "Kategori wajib berupa teks dan tidak boleh kosong"
            });
        }
        updates.category = updates.category.trim();
    }

    if (Object.prototype.hasOwnProperty.call(updates, "price")) {
        if (typeof updates.price !== "number" ||
            !Number.isFinite(updates.price) || updates.price < 0) {
            return res.status(400).json({
                status: "error",
                message: "Harga harus berupa angka dan minimal 0"
            });
        }
    }

    if (Object.prototype.hasOwnProperty.call(updates, "stock")) {
        if (!Number.isInteger(updates.stock) || updates.stock < 0) {
            return res.status(400).json({
                status: "error",
                message: "Stok harus berupa angka bulat dan minimal 0"
            });
        }
    }

    if (Object.prototype.hasOwnProperty.call(updates, "condition")) {
        if (typeof updates.condition !== "string" || !updates.condition.trim()) {
            return res.status(400).json({
                status: "error",
                message: "Kondisi barang wajib berupa teks dan tidak boleh kosong"
            });
        }
        updates.condition = updates.condition.trim();
    }

    Object.assign(asset, updates);

    res.status(200).json({
        status: "success",
        message: "Data barang berhasil diubah",
        data: asset
    });
};

// DELETE menghapus data
const deleteAsset = (req, res) => {
    const id = Number(req.params.id);

    const index = assets.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            status: "error",
            message: "Data barang tidak ditemukan"
        });
    }

    const deletedAsset = assets.splice(index, 1)[0];

    res.status(200).json({
        status: "success",
        message: "Data barang berhasil dihapus",
        data: deletedAsset
    });
};

module.exports = {
    getAllAssets,
    getAssetById,
    createAsset,
    updateAsset,
    deleteAsset
};