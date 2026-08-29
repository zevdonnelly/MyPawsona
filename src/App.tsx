import { useState, type FormEvent } from 'react'
import {
  generatePetMessage,
  SPECIES_OPTIONS,
  TRAITS,
  type Species,
  type Trait,
} from './messageGenerator'
import './App.css'

const MAX_TRAITS = 3

function App() {
  const [name, setName] = useState('')
  const [species, setSpecies] = useState<Species>('dog')
  const [traits, setTraits] = useState<Trait[]>([])
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [speaking, setSpeaking] = useState(false)

  function toggleTrait(trait: Trait) {
    setTraits((current) => {
      if (current.includes(trait)) {
        return current.filter((t) => t !== trait)
      }
      if (current.length >= MAX_TRAITS) {
        return current
      }
      return [...current, trait]
    })
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)

    if (!name.trim()) {
      setError('Give your pet a name first.')
      setMessage(null)
      return
    }

    if (traits.length !== MAX_TRAITS) {
      setError(`Pick exactly ${MAX_TRAITS} personality traits.`)
      setMessage(null)
      return
    }

    setSpeaking(true)
    const next = generatePetMessage(name, species, traits)
    setMessage(next)
    window.setTimeout(() => setSpeaking(false), 450)
  }

  return (
    <div className="page">
      <div className="atmosphere" aria-hidden="true" />

      <main className="shell">
        <header className="brand-block">
          <p className="brand">MyPawsona</p>
          <h1 className="headline">Give your pet a voice.</h1>
          <p className="lede">
            Pick a name, species, and three traits — then hear what they might
            say.
          </p>
        </header>

        <form className="composer" onSubmit={handleSubmit}>
          <label className="field">
            <span className="label">Pet name</span>
            <input
              type="text"
              name="petName"
              autoComplete="off"
              placeholder="e.g. Mochi"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
            />
          </label>

          <fieldset className="field">
            <legend className="label">Species</legend>
            <div className="species-row" role="radiogroup" aria-label="Species">
              {SPECIES_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className={
                    species === option.value
                      ? 'choice choice-active'
                      : 'choice'
                  }
                >
                  <input
                    type="radio"
                    name="species"
                    value={option.value}
                    checked={species === option.value}
                    onChange={() => setSpecies(option.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="field">
            <legend className="label">
              Personality traits
              <span className="hint">
                {traits.length}/{MAX_TRAITS} selected
              </span>
            </legend>
            <div className="trait-grid" role="group" aria-label="Personality traits">
              {TRAITS.map((trait) => {
                const selected = traits.includes(trait)
                const lockedOut = !selected && traits.length >= MAX_TRAITS
                return (
                  <button
                    key={trait}
                    type="button"
                    className={
                      selected
                        ? 'trait trait-selected'
                        : lockedOut
                          ? 'trait trait-muted'
                          : 'trait'
                    }
                    aria-pressed={selected}
                    disabled={lockedOut}
                    onClick={() => toggleTrait(trait)}
                  >
                    {trait}
                  </button>
                )
              })}
            </div>
          </fieldset>

          {error ? (
            <p className="error" role="alert">
              {error}
            </p>
          ) : null}

          <button type="submit" className="cta">
            What Would My Pet Say?
          </button>
        </form>

        {message ? (
          <section
            className={speaking ? 'result result-enter' : 'result'}
            aria-live="polite"
          >
            <p className="result-label">From {name.trim() || 'your pet'}</p>
            <p className="result-message">{message}</p>
          </section>
        ) : null}
      </main>
    </div>
  )
}

export default App
