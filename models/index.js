
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

// TABEL 1: ProductionCase
const ProductionCase = sequelize.define("ProductionCase", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    cycleTime: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
}, {
    tableName: "production_cases"
});

// TABEL 2: Task
const Task = sequelize.define("Task", {
    code: {
        type: DataTypes.STRING,
        allowNull: false
    },

    name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    duration: {
        type: DataTypes.FLOAT,
        allowNull: false
    },

    predecessors: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: "-"
    }
}, {
    tableName: "tasks"
});

// RELASI ONE-TO-MANY
ProductionCase.hasMany(Task, {
    foreignKey: {
        name: "productionCaseId",
        allowNull: false
    },
    onDelete: "CASCADE"
});

Task.belongsTo(ProductionCase, {
    foreignKey: {
        name: "productionCaseId",
        allowNull: false
    }
});

module.exports = {
    sequelize,
    ProductionCase,
    Task
};
