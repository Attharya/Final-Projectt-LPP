
const { Sequelize } = require("sequelize");
const path = require("path");

// Membuat koneksi database SQLite
const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: path.join(
        __dirname,
        "../database/line_balancing.sqlite"
    ),
    logging: false
});

module.exports = sequelize;
