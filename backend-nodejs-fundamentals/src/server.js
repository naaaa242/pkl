const http = require("http");
const { readFile, writeFile } = require("fs/promises");
const path = require("path");

const PORT = 3000;
const lokasiFile = path.join(__dirname, "../data/assets.json");
const FIELD_WAJIB = ["name", "category", "price", "stock", "condition"];

async function ambilSemuaInventaris() {
    const isiFile = await readFile(lokasiFile, "utf-8");
    const data = JSON.parse(isiFile);
    if (!Array.isArray(data)) {
        throw new Error("Format data inventaris tidak valid");
    }
    return data;
}

async function simpanSemuaInventaris(inventaris) {
    await writeFile(lokasiFile, JSON.stringify(inventaris, null, 2), "utf-8");
}

function kirimJson(res, statusCode, payload) {
    res.writeHead(statusCode, { "Content-Type": "application/json" });
    res.end(JSON.stringify(payload));
}

// Helper membaca request body dengan aman
function bacaBodyJson(req) {
    return new Promise((resolve, reject) => {
        let rawBody = "";

        req.on("data", (chunk) => {
            rawBody += chunk.toString("utf-8");
        });

        req.on("end", () => {
            if (!rawBody.trim()) {
                return reject(new Error("Request body tidak boleh kosong"));
            }
            try {
                const parsed = JSON.parse(rawBody);
                if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
                    return reject(new Error("Request body harus berupa objek JSON"));
                }
                resolve(parsed);
            } catch {
                reject(new Error("Format JSON pada request body tidak valid"));
            }
        });

        req.on("error", (err) => {
            reject(err);
        });
    });
}


function cariBerdasarkanId(inventaris, idParam) {
    if (!/^\d+$/.test(idParam)) {
        return { error: "ID barang harus berupa angka positif" };
    }
    const id = Number(idParam);
    const item = inventaris.find((asset) => asset.id === id);
    return { item };
}

function filterBerdasarkanKategori(inventaris, categoryQuery) {
    if (!categoryQuery) {
        return inventaris;
    }
    const target = categoryQuery.toLowerCase();
    return inventaris.filter(
        (asset) => String(asset.category).toLowerCase() === target
    );
}

// Validasi data untuk POST dan PATCH
function validasiDataInventaris(body, { requireAll = true } = {}) {
    const errors = [];

    if (requireAll) {
        for (const field of FIELD_WAJIB) {
            const val = body[field];
            if (val === undefined || val === null || String(val).trim() === "") {
                errors.push(`Field '${field}' wajib diisi`);
            }
        }
    }

    if (body.name !== undefined && (typeof body.name !== "string" || !body.name.trim())) {
        errors.push("Field 'name' harus berupa teks yang valid");
    }

    if (
        body.category !== undefined &&
        (typeof body.category !== "string" || !body.category.trim())
    ) {
        errors.push("Field 'category' harus berupa teks yang valid");
    }

    if (body.condition !== undefined && typeof body.condition !== "string") {
        errors.push("Field 'condition' harus berupa teks");
    }

    if (body.price !== undefined) {
        if (typeof body.price !== "number" || Number.isNaN(body.price) || body.price < 0) {
            errors.push("Field 'price' harus berupa angka >= 0");
        }
    }

    if (body.stock !== undefined) {
        if (
            typeof body.stock !== "number" ||
            !Number.isInteger(body.stock) ||
            body.stock < 0
        ) {
            errors.push("Field 'stock' harus berupa bilangan bulat >= 0");
        }
    }

    if (body.id !== undefined) {
        if (typeof body.id !== "number" || !Number.isInteger(body.id) || body.id <= 0) {
            errors.push("Field 'id' harus berupa bilangan bulat positif");
        }
    }

    return errors;
}

const server = http.createServer(async (req, res) => {
    const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost:" + PORT}`);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    try {
        // GET /
        if (method === "GET" && pathname === "/") {
            return kirimJson(res, 200, {
                message: "Server inventaris sekolah aktif"
            });
        }

       
        if (method === "GET" && pathname === "/assets") {
            const inventaris = await ambilSemuaInventaris();
            const category = parsedUrl.searchParams.get("category");
            const hasil = filterBerdasarkanKategori(inventaris, category);
            return kirimJson(res, 200, hasil);
        }

       
        const matchId = pathname.match(/^\/assets\/([^/]+)$/);
        if (matchId) {
            const idParam = decodeURIComponent(matchId[1]);

         
            if (method === "GET") {
                const inventaris = await ambilSemuaInventaris();
                const { item, error } = cariBerdasarkanId(inventaris, idParam);

                if (error) {
                    return kirimJson(res, 400, { message: error });
                }
                if (!item) {
                    return kirimJson(res, 404, { message: "Barang tidak ditemukan" });
                }
                return kirimJson(res, 200, item);
            }

            if (method === "PATCH") {
                const inventaris = await ambilSemuaInventaris();
                const { item, error } = cariBerdasarkanId(inventaris, idParam);

                if (error) {
                    return kirimJson(res, 400, { message: error });
                }
                if (!item) {
                    return kirimJson(res, 404, { message: "Barang tidak ditemukan" });
                }

                let body;
                try {
                    body = await bacaBodyJson(req);
                } catch (err) {
                    return kirimJson(res, 400, { message: err.message });
                }

                const errors = validasiDataInventaris(body, { requireAll: false });
                if (errors.length > 0) {
                    return kirimJson(res, 400, {
                        message: "Validasi data gagal",
                        errors
                    });
                }

                if (body.id !== undefined && body.id !== item.id) {
                    const duplikat = inventaris.some((asset) => asset.id === body.id);
                    if (duplikat) {
                        return kirimJson(res, 400, {
                            message: `ID ${body.id} sudah digunakan oleh barang lain`
                        });
                    }
                    item.id = body.id;
                }

                if (body.name !== undefined) item.name = body.name.trim();
                if (body.category !== undefined) item.category = body.category.trim();
                if (body.price !== undefined) item.price = body.price;
                if (body.stock !== undefined) item.stock = body.stock;
                if (body.condition !== undefined) item.condition = body.condition.trim();

                await simpanSemuaInventaris(inventaris);
                return kirimJson(res, 200, {
                    message: "Data barang berhasil diperbarui",
                    data: item
                });
            }

            // DELETE /assets/:id
            if (method === "DELETE") {
                const inventaris = await ambilSemuaInventaris();
                const { item, error } = cariBerdasarkanId(inventaris, idParam);

                if (error) {
                    return kirimJson(res, 400, { message: error });
                }
                if (!item) {
                    return kirimJson(res, 404, { message: "Barang tidak ditemukan" });
                }

                const sisaInventaris = inventaris.filter((asset) => asset.id !== item.id);
                await simpanSemuaInventaris(sisaInventaris);

                return kirimJson(res, 200, {
                    message: "Barang berhasil dihapus",
                    deleted: item
                });
            }

            return kirimJson(res, 404, { message: "Method atau endpoint tidak ditemukan" });
        }

        // POST /assets
        if (method === "POST" && pathname === "/assets") {
            let body;
            try {
                body = await bacaBodyJson(req);
            } catch (err) {
                return kirimJson(res, 400, { message: err.message });
            }

            const errors = validasiDataInventaris(body, { requireAll: true });
            if (errors.length > 0) {
                return kirimJson(res, 400, {
                    message: "Validasi data gagal",
                    errors
                });
            }

            const inventaris = await ambilSemuaInventaris();

            let idBaru;
            if (body.id !== undefined) {
                const sudahAda = inventaris.some((asset) => asset.id === body.id);
                if (sudahAda) {
                    return kirimJson(res, 400, {
                        message: `ID ${body.id} sudah digunakan, gunakan ID lain`
                    });
                }
                idBaru = body.id;
            } else {
                idBaru =
                    inventaris.length > 0
                        ? Math.max(...inventaris.map((asset) => asset.id)) + 1
                        : 1;
            }

            const itemBaru = {
                id: idBaru,
                name: body.name.trim(),
                category: body.category.trim(),
                price: body.price,
                stock: body.stock,
                condition: body.condition.trim()
            };

            inventaris.push(itemBaru);
            await simpanSemuaInventaris(inventaris);

            return kirimJson(res, 201, {
                message: "Barang berhasil ditambahkan",
                data: itemBaru
            });
        }

        // Endpoint lain yang tidak dikenali
        return kirimJson(res, 404, {
            message: "Endpoint tidak ditemukan"
        });
    } catch (error) {
        console.error("Server error:", error);
        return kirimJson(res, 500, {
            message: "Terjadi kesalahan internal pada server"
        });
    }
});

server.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});