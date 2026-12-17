
/* ==========================================
   IMPORT CLASS
========================================== */

const {
    AssemblyTask,
    Workstation
} = require("./classes");


/* ==========================================
   FUNGSI UTAMA ALGORITMA RPW
========================================== */

function calculateRPW(rawTasks, rawCycleTime) {

    // 1. VALIDASI DATA AWAL

    if (!Array.isArray(rawTasks) || rawTasks.length === 0) {

        throw new Error(
            "Belum ada elemen pekerjaan."
        );

    }

    const cycleTime = Number(rawCycleTime);

    if (!Number.isFinite(cycleTime) || cycleTime <= 0) {

        throw new Error(
            "Waktu siklus harus lebih dari 0."
        );

    }


    // 2. MEMBUAT OBJEK PEKERJAAN

    const elements = rawTasks.map(task => {

        const predecessors = [
            ...new Set(
                String(task.predecessors || "-")
                    .split(",")
                    .map(code => code.trim().toUpperCase())
                    .filter(code => code && code !== "-")
            )
        ];

        return new AssemblyTask({

            id: task.id,

            code: String(task.code)
                .trim()
                .toUpperCase(),

            name: task.name,

            duration: task.duration,

            predecessors

        });

    });


    // 3. VALIDASI KODE DAN DURASI

    const taskMap = new Map();

    for (const task of elements) {

        if (!task.code || taskMap.has(task.code)) {

            throw new Error(
                "Kode pekerjaan harus unik."
            );

        }

        if (
            !Number.isFinite(task.duration) ||
            task.duration <= 0
        ) {

            throw new Error(
                `Durasi pekerjaan ${task.code} tidak valid.`
            );

        }

        if (task.duration > cycleTime) {

            throw new Error(
                `Durasi pekerjaan ${task.code} melebihi waktu siklus.`
            );

        }

        taskMap.set(task.code, task);

    }


    // 4. MEMBANGUN HUBUNGAN PREDECESSOR

    const successors = new Map();

    elements.forEach(task => {

        successors.set(
            task.code,
            new Set()
        );

    });


    elements.forEach(task => {

        for (const predecessor of task.predecessors) {

            if (!taskMap.has(predecessor)) {

                throw new Error(
                    `Pekerjaan pendahulu ${predecessor} tidak ditemukan.`
                );

            }

            if (predecessor === task.code) {

                throw new Error(
                    `Pekerjaan ${task.code} tidak boleh menjadi pendahulunya sendiri.`
                );

            }

            successors.get(predecessor).add(task.code);

        }

    });


    // 5. MEMERIKSA SIKLUS PRECEDENCE

    const indegree = new Map();

    elements.forEach(task => {

        indegree.set(
            task.code,
            task.predecessors.length
        );

    });


    const queue = elements
        .filter(task => indegree.get(task.code) === 0)
        .map(task => task.code);

    let processed = 0;


    while (queue.length > 0) {

        const current = queue.shift();

        processed++;

        for (const successor of successors.get(current)) {

            indegree.set(
                successor,
                indegree.get(successor) - 1
            );

            if (indegree.get(successor) === 0) {

                queue.push(successor);

            }

        }

    }


    if (processed !== elements.length) {

        throw new Error(
            "Hubungan pekerjaan membentuk siklus."
        );

    }


    // 6. MENGHITUNG POSITIONAL WEIGHT

    const rankings = elements.map(task => {

        const visited = new Set();

        const stack = [
            ...successors.get(task.code)
        ];


        while (stack.length > 0) {

            const current = stack.pop();

            if (visited.has(current)) {
                continue;
            }

            visited.add(current);

            for (const next of successors.get(current)) {

                stack.push(next);

            }

        }


        // Mengambil durasi seluruh successor unik
        const successorDurations = [...visited].map(code => {

            return taskMap.get(code).duration;

        });


        // Memanggil method dari class AssemblyTask
        task.positionalWeight =
            task.calculatePositionalWeight(successorDurations);


        // Memanggil method polymorphism
        task.typeLabel = task.getTypeLabel();


        return task;

    });


    // 7. MENGURUTKAN RANKING RPW

    rankings.sort((a, b) => {

        return (

            b.positionalWeight - a.positionalWeight ||

            b.duration - a.duration ||

            a.code.localeCompare(b.code)

        );

    });


    // 8. MEMBAGI PEKERJAAN KE STASIUN KERJA

    const assigned = new Set();

    const stations = [];


    while (assigned.size < elements.length) {

        // Membuat objek stasiun kerja baru
        const station = new Workstation(
            stations.length + 1,
            cycleTime
        );


        while (true) {

            // Mencari pekerjaan dengan prioritas
            // RPW tertinggi yang memenuhi persyaratan

            const nextTask = rankings.find(task => {

                if (assigned.has(task.code)) {
                    return false;
                }

                const precedenceReady =
                    task.isReady(assigned);

                const fits =
                    station.canAdd(task);

                return precedenceReady && fits;

            });


            // Jika tidak ada pekerjaan yang bisa dimasukkan
            if (!nextTask) {
                break;
            }


            // Menambahkan pekerjaan ke stasiun
            station.addTask(nextTask);

            assigned.add(nextTask.code);

        }


        if (station.tasks.length === 0) {

            throw new Error(
                "Pembagian stasiun kerja tidak dapat diselesaikan."
            );

        }


        stations.push(station);

    }


    // 9. MENGHITUNG PERFORMA LINI

    const totalWorkTime = elements.reduce(

        (total, task) => total + task.duration,

        0

    );


    const totalAvailableTime =
        stations.length * cycleTime;


    const idleTime = stations.reduce(

        (total, station) => {

            return total + station.getIdleTime();

        },

        0

    );


    const efficiency =
        (totalWorkTime / totalAvailableTime) * 100;


    const balanceDelay =
        100 - efficiency;


    // 10. MENGEMBALIKAN HASIL

    return {

        rankings,

        stations,

        metrics: {

            totalTasks: elements.length,

            totalWorkTime,

            cycleTime,

            totalStations: stations.length,

            totalAvailableTime,

            idleTime,

            efficiency,

            balanceDelay

        }

    };

}


/* ==========================================
   EXPORT FUNGSI RPW
========================================== */

module.exports = {
    calculateRPW
};
