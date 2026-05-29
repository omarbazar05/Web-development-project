const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {
    fullName: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    dob: DataTypes.DATEONLY,
    phone: DataTypes.STRING,
    gender: DataTypes.STRING,
    photo: DataTypes.STRING,
    studentId: DataTypes.STRING,
    cycle: DataTypes.STRING,
    department: DataTypes.STRING,
    skills: DataTypes.STRING,
    favoriteProfessor: DataTypes.STRING,
    satisfaction: DataTypes.STRING,
    notes: DataTypes.TEXT
});

module.exports = User;