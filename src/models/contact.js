// models/contact.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ContactMessage = sequelize.define("ContactMessage", {
    fullName: DataTypes.STRING,
    email: DataTypes.STRING,
    message: DataTypes.TEXT
});

module.exports = ContactMessage;