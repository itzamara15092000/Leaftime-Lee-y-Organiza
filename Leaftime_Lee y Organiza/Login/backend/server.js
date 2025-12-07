const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Conexión a MongoDB
mongoose.connect("mongodb://localhost:27017/Login", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB conectado"))
.catch(err => console.log(err));

// Importar modelo
const User = require("./models/User");

// Ruta de registro
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExist = await User.findOne({ email });
    if (userExist) return res.json({ ok: false, msg: "Este email ya está registrado" });

    const newUser = new User({
      name,
      email,
      password
    });

    await newUser.save();
    res.json({ ok: true, msg: "Registro exitoso" });
  } catch (err) {
    res.json({ ok: false, msg: "Error en el servidor" });
  }
});

// Ruta de login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.json({ ok: false, msg: "Usuario no encontrado" });

  if (password !== user.password)
    return res.json({ ok: false, msg: "Contraseña incorrecta" });

  res.json({ ok: true, msg: "Login correcto" });
});

app.listen(4000, () => console.log("Servidor corriendo en puerto 4000"));
