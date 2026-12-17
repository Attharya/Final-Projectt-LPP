
/* ==========================================
   CLASS 1: WORK ELEMENT
   Class induk elemen pekerjaan
========================================== */

class WorkElement {

    // PROPERTY
    constructor(data) {

        this.id = data.id ?? null;
        this.code = data.code;
        this.name = data.name;
        this.duration = Number(data.duration);
        this.predecessors = data.predecessors || [];

    }


    // METHOD 1: Menghitung bobot posisi
    calculatePositionalWeight(successorDurations) {

        const totalSuccessorTime = successorDurations.reduce(
            (total, duration) => total + duration,
            0
        );

        return this.duration + totalSuccessorTime;

    }


    // METHOD 2: Memeriksa kesiapan pekerjaan
    isReady(assignedCodes) {

        return this.predecessors.every(code =>
            assignedCodes.has(code)
        );

    }


    // METHOD 3: Mengambil jenis pekerjaan
    getTypeLabel() {

        return "Elemen pekerjaan";

    }

}


/* ==========================================
   CLASS 2: ASSEMBLY TASK
   INHERITANCE DAN POLYMORPHISM
========================================== */

class AssemblyTask extends WorkElement {

    constructor(data) {

        // Mengambil property dari class induk
        super(data);

        this.category = "Perakitan";

    }


    // POLYMORPHISM:
    // Mengubah perilaku method dari class induk
    getTypeLabel() {

        return "Elemen perakitan";

    }

}


/* ==========================================
   CLASS 3: WORKSTATION
   Mengelola stasiun kerja
========================================== */

class Workstation {

    constructor(number, cycleTime) {

        this.number = number;
        this.cycleTime = cycleTime;

        this.tasks = [];
        this.totalTime = 0;

    }


    // METHOD 1: Memeriksa kapasitas stasiun
    canAdd(task) {

        return (
            this.totalTime + task.duration
            <= this.cycleTime + 1e-9
        );

    }


    // METHOD 2: Menambahkan pekerjaan
    addTask(task) {

        if (!this.canAdd(task)) {

            throw new Error(
                "Waktu pekerjaan melebihi kapasitas stasiun kerja."
            );

        }

        this.tasks.push(task);

        this.totalTime += task.duration;

    }


    // METHOD 3: Menghitung waktu menganggur
    getIdleTime() {

        return Math.max(
            0,
            this.cycleTime - this.totalTime
        );

    }


    // METHOD 4: Menghitung persentase penggunaan
    getUtilization() {

        return (
            this.totalTime / this.cycleTime
        ) * 100;

    }

}


/* ==========================================
   EXPORT CLASS
========================================== */

module.exports = {
    WorkElement,
    AssemblyTask,
    Workstation
};
