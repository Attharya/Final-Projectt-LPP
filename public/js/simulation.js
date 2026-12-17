
/* ==========================================
   SIMULATION UTILIZATION BAR
========================================== */

// Mengambil seluruh indikator penggunaan stasiun kerja
const utilizationBars = document.querySelectorAll(
    ".utilization-fill"
);


// Mengatur panjang indikator
utilizationBars.forEach(bar => {

    // Mengambil persentase dari atribut HTML
    const utilization = Number(
        bar.dataset.utilization
    );


    // Memastikan nilainya valid
    if (!Number.isFinite(utilization)) {
        return;
    }


    // Membatasi nilai antara 0 sampai 100
    const percentage = Math.max(
        0,
        Math.min(100, utilization)
    );


    // Mengatur lebar indikator
    bar.style.width = `${percentage}%`;

});
