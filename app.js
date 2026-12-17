
/* ==========================================
   1. IMPORT LIBRARY DAN MODULE
========================================== */

const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const path = require("path");

const {
    sequelize,
    ProductionCase,
    Task
} = require("./models");

const {
    calculateRPW
} = require("./services/rpw");

const {
    saveSimulationLog
} = require("./services/auditLog");


/* ==========================================
   2. KONFIGURASI APLIKASI
========================================== */

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(expressLayouts);
app.set("layout", "layouts/main");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));


/* ==========================================
   3. SKENARIO PRODUKSI DEFAULT
========================================== */

async function getDefaultCase() {

    const [productionCase] = await ProductionCase.findOrCreate({

        where: {
            title: "Simulasi Produksi 1"
        },

        defaults: {
            description: "Simulasi lini perakitan",
            cycleTime: 60
        }

    });

    return productionCase;
}


/* ==========================================
   4. HALAMAN BERANDA
========================================== */

app.get("/", (req, res) => {

    res.render("pages/home", {
        title: "Home"
    });

});


/* ==========================================
   5. READ: MENAMPILKAN PEKERJAAN
========================================== */

app.get("/tasks", async (req, res) => {

    try {

        const productionCase = await getDefaultCase();

        const tasks = await Task.findAll({

            where: {
                productionCaseId: productionCase.id
            },

            order: [
                ["code", "ASC"]
            ]

        });

        res.render("pages/results", {
            title: "Data Pekerjaan",
            tasks,
            productionCase
        });

    } catch (error) {

        console.error(error);

        res.status(500).send(
            "Gagal mengambil data pekerjaan."
        );

    }

});


/* ==========================================
   6. FORM TAMBAH PEKERJAAN
========================================== */

app.get("/tasks/new", (req, res) => {

    res.render("pages/form", {

        title: "Tambah Pekerjaan",
        task: null,
        error: null

    });

});


/* ==========================================
   7. CREATE: MENYIMPAN PEKERJAAN
========================================== */

app.post("/tasks", async (req, res) => {

    try {

        const productionCase = await getDefaultCase();

        const code = String(req.body.code || "")
            .trim()
            .toUpperCase();

        const name = String(req.body.name || "")
            .trim();

        const duration = Number(req.body.duration);

        const predecessors = String(
            req.body.predecessors || "-"
        ).trim() || "-";


        if (
            !code ||
            !name ||
            !Number.isFinite(duration) ||
            duration <= 0
        ) {

            return res.status(400).render("pages/form", {

                title: "Tambah Pekerjaan",
                task: req.body,
                error: "Data tidak valid. Periksa kembali isian."

            });

        }


        const duplicate = await Task.findOne({

            where: {
                code,
                productionCaseId: productionCase.id
            }

        });


        if (duplicate) {

            return res.status(400).render("pages/form", {

                title: "Tambah Pekerjaan",
                task: req.body,
                error: "Kode pekerjaan sudah digunakan."

            });

        }


        await Task.create({

            code,
            name,
            duration,
            predecessors,
            productionCaseId: productionCase.id

        });


        res.redirect("/tasks");

    } catch (error) {

        console.error(error);

        res.status(500).send(
            "Gagal menambahkan pekerjaan."
        );

    }

});


/* ==========================================
   8. FORM EDIT PEKERJAAN
========================================== */

app.get("/tasks/:id/edit", async (req, res) => {

    try {

        const task = await Task.findByPk(req.params.id);

        if (!task) {
            return res.redirect("/tasks");
        }

        res.render("pages/form", {

            title: "Edit Pekerjaan",
            task,
            error: null

        });

    } catch (error) {

        console.error(error);

        res.status(500).send(
            "Gagal membuka data pekerjaan."
        );

    }

});


/* ==========================================
   9. UPDATE PEKERJAAN
========================================== */

app.post("/tasks/:id/update", async (req, res) => {

    try {

        const task = await Task.findByPk(req.params.id);

        if (!task) {
            return res.redirect("/tasks");
        }


        const code = String(req.body.code || "")
            .trim()
            .toUpperCase();

        const name = String(req.body.name || "")
            .trim();

        const duration = Number(req.body.duration);

        const predecessors = String(
            req.body.predecessors || "-"
        ).trim() || "-";


        if (
            !code ||
            !name ||
            !Number.isFinite(duration) ||
            duration <= 0
        ) {

            return res.status(400).render("pages/form", {

                title: "Edit Pekerjaan",

                task: {
                    ...req.body,
                    id: task.id
                },

                error: "Data tidak valid. Periksa kembali isian."

            });

        }


        const duplicate = await Task.findOne({

            where: {
                code,
                productionCaseId: task.productionCaseId
            }

        });


        if (duplicate && duplicate.id !== task.id) {

            return res.status(400).render("pages/form", {

                title: "Edit Pekerjaan",

                task: {
                    ...req.body,
                    id: task.id
                },

                error: "Kode pekerjaan sudah digunakan."

            });

        }


        await task.update({

            code,
            name,
            duration,
            predecessors

        });


        res.redirect("/tasks");

    } catch (error) {

        console.error(error);

        res.status(500).send(
            "Gagal memperbarui pekerjaan."
        );

    }

});


/* ==========================================
   10. DELETE PEKERJAAN
========================================== */

app.post("/tasks/:id/delete", async (req, res) => {

    try {

        const task = await Task.findByPk(req.params.id);

        if (task) {
            await task.destroy();
        }

        res.redirect("/tasks");

    } catch (error) {

        console.error(error);

        res.status(500).send(
            "Gagal menghapus pekerjaan."
        );

    }

});


/* ==========================================
   11. HALAMAN SIMULASI RPW
========================================== */

app.get("/simulation", async (req, res) => {

    try {

        const productionCase = await getDefaultCase();

        const tasks = await Task.findAll({

            where: {
                productionCaseId: productionCase.id
            },

            order: [
                ["code", "ASC"]
            ]

        });


        res.render("pages/simulation", {

            title: "RPW Simulation",
            tasks,
            productionCase,
            cycleTime: productionCase.cycleTime,
            result: null,
            error: null

        });

    } catch (error) {

        console.error(error);

        res.status(500).send(
            "Gagal membuka halaman simulasi."
        );

    }

});


/* ==========================================
   12. PERHITUNGAN RPW
========================================== */

app.post("/simulation/calculate", async (req, res) => {

    try {

        const productionCase = await getDefaultCase();

        const tasks = await Task.findAll({

            where: {
                productionCaseId: productionCase.id
            },

            order: [
                ["code", "ASC"]
            ]

        });


        const cycleTime = Number(req.body.cycleTime);

        let result;


        // MENJALANKAN ALGORITMA RPW

        try {

            result = calculateRPW(
                tasks,
                cycleTime
            );

        } catch (error) {

            return res.status(400).render("pages/simulation", {

                title: "RPW Simulation",
                tasks,
                productionCase,
                cycleTime: req.body.cycleTime,
                result: null,
                error: error.message

            });

        }


        // MEMPERBARUI WAKTU SIKLUS

        await productionCase.update({
            cycleTime
        });


        // MENYIMPAN RIWAYAT SIMULASI

        try {

            await saveSimulationLog(result.metrics);

            console.log(
                "Riwayat simulasi berhasil disimpan!"
            );

        } catch (logError) {

            console.error(
                "Gagal menyimpan riwayat:",
                logError.message
            );

        }


        // MENAMPILKAN HASIL

        res.render("pages/simulation", {

            title: "RPW Simulation",
            tasks,
            productionCase,
            cycleTime,
            result,
            error: null

        });

    } catch (error) {

        console.error(error);

        res.status(500).send(
            "Gagal menjalankan simulasi RPW."
        );

    }

});


/* ==========================================
   13. MENJALANKAN DATABASE DAN SERVER
========================================== */

async function startServer() {

    try {

        await sequelize.authenticate();

        console.log("Database berhasil terhubung!");


        await sequelize.sync();

        console.log("Tabel database berhasil dibuat!");


        // TIDAK ADA DATA CONTOH OTOMATIS

        app.listen(PORT, () => {

            console.log(
                `Server berjalan di http://localhost:${PORT}`
            );

        });

    } catch (error) {

        console.error(
            "Gagal menjalankan aplikasi:",
            error
        );

    }

}


startServer();
