import { useState } from "react"
import { supabase } from "./supabaseClient"
import "./App.css"

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    service: "",
    message: "",
  })

  const [status, setStatus] = useState("")

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    setStatus("Bericht wordt verzonden...")

    const { error } = await supabase.from("appointments").insert([
      {
        name: form.name,
        email: form.email,
        date: form.date,
        time: form.time,
        service: form.service,
        message: form.message,
        status: "nieuw",
      },
    ])

    if (error) {
      console.log(error)
      setStatus("Er ging iets mis. Probeer het later opnieuw.")
      return
    }

    setStatus("success")

    setForm({
      name: "",
      email: "",
      date: "",
      time: "",
      service: "",
      message: "",
    })
  }

  return (
    <main>
      <nav>
        <h2>Mehndi by Shruti</h2>

        <div className="nav-links">
          <a href="#about">Over mij</a>
          <a href="#work">Mijn werk</a>
          <a href="#style">Stijl</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Personal mehndi portfolio</p>

          <h1>
            Modern mehndi,
            <span> softly detailed.</span>
          </h1>

          <p className="hero-intro">
            Een persoonlijk portfolio voor verfijnde mehndi designs met zachte
            lijnen, rustige composities en een moderne uitstraling.
          </p>

          <div className="hero-buttons">
            <a href="#work" className="button">
              Bekijk mijn werk
            </a>

            <a href="#contact" className="text-link">
              Stuur een bericht
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img src="/images/design1.jpg" alt="Mehndi design" />

          <div className="floating-note">made with care</div>
        </div>
      </section>

      <section id="about" className="about-section">
        <p className="eyebrow">Over mij</p>

        <div className="about-layout">
          <h2>
            Mehndi met aandacht voor rust, detail en eigen stijl.
          </h2>

          <div>
            <p>
              Mehndi begon voor mij als iets creatiefs waar ik steeds opnieuw
              naar terugkeerde. Door de jaren heen ontwikkelde dat zich vanzelf
              tot een persoonlijke stijl met verfijnde lijnen, zachte details en
              rustige composities.
            </p>

            <p>
              Deze website is vooral een plek waar ik mijn werk, inspiratie en
              creatieve ontwikkeling verzamel.
            </p>

            <p>
              Op aanvraag sta ik ook open om mehndi te zetten voor bepaalde
              gelegenheden of persoonlijke momenten. Voel je vrij om contact op
              te nemen als je een idee in gedachten hebt.
            </p>
          </div>
        </div>
      </section>

      <section id="work" className="work-section">
        <p className="eyebrow">Mijn werk</p>

        <h2>Een sfeerimpressie van mijn designs</h2>

        <div className="editorial-gallery">
          <img src="/images/design1.jpg" alt="Design 1" />
          <img src="/images/design2.jpg" alt="Design 2" />
          <img src="/images/design3.jpg" alt="Design 3" />
        </div>
      </section>

      <section id="style" className="services-section minimal-style-section">
        <p className="eyebrow">Signature style</p>

        <h2>
          Verfijnde mehndi met zachte lijnen, rustige details en een moderne
          uitstraling.
        </h2>

        <p className="section-intro">
          Elk ontwerp ontstaat vanuit aandacht voor compositie, detail en wat
          natuurlijk aanvoelt bij de hand zelf.
        </p>
      </section>

      <section className="brand-strip">
        <span>soft lines</span>
        <span>clean details</span>
        <span>personal style</span>
        <span>made with care</span>
      </section>

      <section id="instagram" className="instagram-section">
        <div>
          <p className="eyebrow">Instagram</p>

          <h2>Meer designs en inspiratie.</h2>

          <p>
            Op Instagram deel ik mijn nieuwste werk, details en creatieve
            inspiratie.
          </p>
        </div>

        <a
          href="https://www.instagram.com/mehendi.sscx"
          target="_blank"
          className="button"
        >
          Bekijk @mehendi.sscx
        </a>
      </section>

      <section id="contact" className="booking-section">
        <div className="booking-copy">
          <p className="eyebrow">Contact</p>

          <h2>Stuur gerust een bericht.</h2>

          <p>
            Heb je een idee, gelegenheid of design in gedachten? Laat gerust een
            bericht achter.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Naam"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="E-mail"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />

          <select
            name="time"
            value={form.time}
            onChange={handleChange}
            required
          >
            <option value="">Voorkeurstijd</option>
            <option>11:00</option>
            <option>12:00</option>
            <option>13:00</option>
            <option>14:00</option>
            <option>15:00</option>
            <option>16:00</option>
            <option>17:00</option>
            <option>18:00</option>
          </select>

          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            required
          >
            <option value="">Waar gaat je bericht over?</option>
            <option>Minimal details</option>
            <option>Single hand</option>
            <option>Both hands</option>
            <option>Custom idea</option>
            <option>Personal moment</option>
          </select>

          <textarea
            name="message"
            placeholder="Vertel kort wat je in gedachten hebt."
            value={form.message}
            onChange={handleChange}
          />

          <button type="submit">Bericht verzenden</button>

          {status === "success" && (
            <div className="success-message">
              <h3>Je bericht is ontvangen ✨</h3>
              <p>Ik neem rustig contact met je op.</p>
            </div>
          )}

          {status !== "" && status !== "success" && (
            <p className="status">{status}</p>
          )}
        </form>
      </section>

      <section className="privacy-section">
        <p className="privacy-title">Privacy</p>

        <p className="privacy-text">
          Gegevens uit het contactformulier gebruik ik alleen om op je bericht
          te reageren.
        </p>

        <p className="privacy-text">
          Ik deel deze gegevens niet met anderen en bewaar ze niet langer dan
          nodig.
        </p>
      </section>

      <footer>
        <div>
          <h3>Mehndi by Shruti</h3>

          <p>Personal mehndi portfolio based in the Netherlands.</p>
        </div>

        <a href="https://www.instagram.com/mehendi.sscx" target="_blank">
          Instagram
        </a>
      </footer>
    </main>
  )
}

export default App