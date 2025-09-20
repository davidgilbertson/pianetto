import './App.css'

function App() {
  return (
    <div className="app">
      <header className="hero">
        <h1>Pianetto</h1>
        <p>
          Your personalized scale coach is warming up. Soon you&apos;ll be able to pick a scale
          and have Pianetto guide you through every note.
        </p>
        <div className="actions">
          <button type="button" disabled>
            Start practice
          </button>
          <span className="note">Preview coming soon</span>
        </div>
      </header>
      <section className="details">
        <p>
          We&apos;re composing the experience: real-time playback, visual fingering hints, and custom
          practice routines.
        </p>
      </section>
    </div>
  )
}

export default App
