const express = require("express")
const cors = require("cors")
const sqlite3 = require("sqlite3").verbose()

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

/* =========================
   DATABASE
========================= */

const db = new sqlite3.Database("./appointments.db")

db.run(`
  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    service TEXT NOT NULL,
    message TEXT,
    status TEXT DEFAULT 'nieuw',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)

/* =========================
   TEST ROUTE
========================= */

app.get("/", (req, res) => {
  res.send("Backend draait ✨")
})

/* =========================
   NIEUWE AFSPRAAK
========================= */

app.post("/appointments", (req, res) => {
  const {
    name,
    email,
    date,
    time,
    service,
    message,
  } = req.body

  console.log("Nieuwe afspraak ontvangen")

  if (!name || !email || !date || !time || !service) {
    return res.status(400).json({
      error: "Vul alle verplichte velden in.",
    })
  }

  db.get(
    "SELECT * FROM appointments WHERE date = ? AND time = ?",
    [date, time],

    (err, existing) => {
      if (err) {
        console.log(err)

        return res.status(500).json({
          error: "Database fout.",
        })
      }

      if (existing) {
        return res.status(409).json({
          error: "Deze tijd is al geboekt.",
        })
      }

      db.run(
        `
        INSERT INTO appointments
        (name, email, date, time, service, message, status)

        VALUES (?, ?, ?, ?, ?, ?, ?)
      `,

        [
          name,
          email,
          date,
          time,
          service,
          message,
          "nieuw",
        ],

        function (err) {
          if (err) {
            console.log(err)

            return res.status(500).json({
              error: "Afspraak opslaan mislukt.",
            })
          }

          console.log("Afspraak succesvol opgeslagen")

          res.json({
            success: true,
          })
        }
      )
    }
  )
})

/* =========================
   ALLE AFSPRAKEN
========================= */

app.get("/appointments", (req, res) => {
  db.all(
    "SELECT * FROM appointments ORDER BY date, time",

    [],

    (err, rows) => {
      if (err) {
        return res.status(500).json({
          error: "Kon afspraken niet ophalen.",
        })
      }

      res.json(rows)
    }
  )
})

/* =========================
   STATUS WIJZIGEN
========================= */

app.patch("/appointments/:id/status", (req, res) => {
  const { id } = req.params
  const { status } = req.body

  db.run(
    "UPDATE appointments SET status = ? WHERE id = ?",

    [status, id],

    function (err) {
      if (err) {
        return res.status(500).json({
          error: "Status aanpassen mislukt.",
        })
      }

      res.json({
        success: true,
      })
    }
  )
})

/* =========================
   VERWIJDEREN
========================= */

app.delete("/appointments/:id", (req, res) => {
  const { id } = req.params

  db.run(
    "DELETE FROM appointments WHERE id = ?",

    [id],

    function (err) {
      if (err) {
        return res.status(500).json({
          error: "Verwijderen mislukt.",
        })
      }

      res.json({
        success: true,
      })
    }
  )
})

/* =========================
   SERVER
========================= */

app.listen(PORT, () => {
  console.log(`Server draait op http://localhost:${PORT}`)
})