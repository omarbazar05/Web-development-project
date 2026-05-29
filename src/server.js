require("dotenv").config();

const express = require("express");
const path = require("path");
const multer = require("multer");

const sequelize = require("./config/db");
const User = require("./models/user");
const ContactMessage = require("./models/contact");

const app = express();

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// static
app.use(express.static(path.join(__dirname, "..")));

// multer   
const upload = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => cb(null, "src/uploads"),
        filename: (req, file, cb) =>
            cb(null, Date.now() + "-" + file.originalname)
    })
});

// sync DB
sequelize.sync()
    .then(() => console.log("Database synced "))
    .catch(err => console.log(err));

// pages
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../index.html"));
});

app.get("/joinUs", (req, res) => {
    res.sendFile(path.join(__dirname, "../joinUs.html"));
});


// ================= CONTACT =================
app.post("/contact-us", async (req, res) => {
    try {
        const { fullName, email, message } = req.body;

        const result = await ContactMessage.create({
            fullName,
            email,
            message
        });

        res.send(`Message saved with ID: ${result.id}`);

    } catch (err) {
        console.log(err);
        res.status(500).send("Error");
    }
});


// ================= REGISTER =================
app.post("/register", upload.single("photo"), async (req, res) => {
    try {
        const data = req.body;

        const user = await User.create({
            fullName: data.fullName,
            email: data.email,
            password: data.password,
            dob: data.dob,
            phone: data.phone,
            gender: data.gender,
            photo: req.file ? req.file.filename : null,
            studentId: data.studentId,
            cycle: data.cycle,
            department: data.department,
            skills: Array.isArray(data.skills)
                ? data.skills.join(",")
                : data.skills,
            favoriteProfessor: data.favoriteProfessor,
            satisfaction: data.satisfaction,
            notes: data.notes
        });

        res.send(`
            <h2>Registration Successful 🎉</h2>
            <p>Welcome ${user.fullName}</p>
            <a href="/joinUs">Back</a>
        `);

    } catch (err) {
        console.log(err);
        res.status(500).send("Registration failed ");
    }
});


// start server
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});