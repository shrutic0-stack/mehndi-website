import { useEffect, useState } from "react"
import "./App.css"

function Admin() {
  const [appointments, setAppointments] = useState([])
  const [password, setPassword] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("adminLoggedIn") === "true"
  )

  const ADMIN_PASSWORD = "shruti123"

  useEffect(() => {
    if (isLoggedIn) {
      fetchAppointments()
    }
  }, [isLoggedIn])

  function login(e) {
    e.preventDefault()

    if (password === ADMIN_PASSWORD) {
      localStorage.setItem("adminLoggedIn", "true")
      setIsLoggedIn(true)
    } else {
      alert("Wachtwoord klopt niet.")
    }
  }

  function logout() {
    localStorage.removeItem("adminLoggedIn")
    setIsLoggedIn(false)
    setPassword("")
  }

  function fetchAppointments() {
    fetch("http://localhost:5000/appointments")
      .then((res) => res.json())
      .then((data) => setAppointments(data))
  }

  async function updateStatus(id, status) {
    await fetch(`http://localhost:5000/appointments/${id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    })

    fetchAppointments()
  }

  async function deleteAppointment(id) {
    const confirmDelete = confirm(
      "Weet je zeker dat je deze afspraak wilt verwijderen?"
    )

    if (!confirmDelete) return

    await fetch(`http://localhost:5000/appointments/${id}`, {
      method: "DELETE",
    })

    fetchAppointments()
  }

  if (!isLoggedIn) {
    return (
      <main>
        <section className="section admin-login-section">
          <p className="label">Admin login</p>

          <h1>Dashboard toegang</h1>

          <p className="intro">
            Log in om je afspraakaanvragen te bekijken en beheren.
          </p>

          <form className="admin-login-form" onSubmit={login}>
            <input
              type="password"
              placeholder="Admin wachtwoord"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">Inloggen</button>
          </form>
        </section>
      </main>
    )
  }

  return (
    <main>
      <section className="section">
        <p className="label">Admin dashboard</p>

        <h1>Afspraken overzicht</h1>

        <p className="intro">
          Bekijk, bevestig, annuleer of verwijder afspraakaanvragen.
        </p>

        <div className="admin-dashboard-actions">
          <button onClick={fetchAppointments}>Vernieuwen</button>
          <button onClick={logout}>Uitloggen</button>
        </div>

        <div className="admin-grid">
          {appointments.map((appointment) => (
            <div className="admin-card" key={appointment.id}>
              <div className="admin-top">
                <h3>{appointment.name}</h3>
                <span>{appointment.status || "nieuw"}</span>
              </div>

              <p>
                <strong>Email:</strong> {appointment.email}
              </p>

              <p>
                <strong>Datum:</strong> {appointment.date}
              </p>

              <p>
                <strong>Tijd:</strong> {appointment.time}
              </p>

              <p>
                <strong>Service:</strong> {appointment.service}
              </p>

              <p>
                <strong>Bericht:</strong>{" "}
                {appointment.message || "Geen bericht"}
              </p>

              <div className="admin-actions">
                <button onClick={() => updateStatus(appointment.id, "bevestigd")}>
                  Bevestigen
                </button>

                <button onClick={() => updateStatus(appointment.id, "geannuleerd")}>
                  Annuleren
                </button>

                <button onClick={() => deleteAppointment(appointment.id)}>
                  Verwijderen
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Admin