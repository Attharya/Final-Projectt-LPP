
/* ==========================================
   IMPORT FILE SYSTEM
========================================== */

const fs = require("fs/promises");

const path = require("path");


/* ==========================================
   LOKASI FILE RIWAYAT
========================================== */

const logDirectory = path.join(
    __dirname,
    "../logs"
);

const logFile = path.join(
    logDirectory,
    "simulation-history.jsonl"
);


/* ==========================================
   FUNGSI MENYIMPAN RIWAYAT
========================================== */

async function saveSimulationLog(metrics) {

    // Membuat folder logs secara otomatis
    await fs.mkdir(logDirectory, {
        recursive: true
    });


    // Menyiapkan data yang akan disimpan
    const logData = {

        tanggal: new Date().toISOString(),

        totalPekerjaan: metrics.totalTasks,

        waktuSiklus: metrics.cycleTime,

        totalWaktuKerja: metrics.totalWorkTime,

        jumlahStasiun: metrics.totalStations,

        totalWaktuTersedia: metrics.totalAvailableTime,

        waktuMenganggur: metrics.idleTime,

        efisiensi: metrics.efficiency,

        ketidakseimbangan: metrics.balanceDelay

    };


    // Menambahkan data ke file riwayat
    await fs.appendFile(

        logFile,

        JSON.stringify(logData) + "\n",

        "utf-8"

    );


    return logData;

}


/* ==========================================
   EXPORT FUNGSI
========================================== */

module.exports = {
    saveSimulationLog
};
