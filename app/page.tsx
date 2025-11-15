import Link from "next/link";

const MOVEMENT_STEPS = [
  {
    title: "Pinky bends",
    description:
      "Lift your hand so the palm faces you. Slowly curl only the pinky toward the base of the palm, pause for a breath, then unfurl. Keep the other fingers relaxed. Repeat 10–15 times."
  },
  {
    title: "Finger spread",
    description:
      "Extend all five fingers and fan them as wide as is comfortable. Hold for 3–5 seconds, feeling the stretch across the pinky side of the hand, then release."
  },
  {
    title: "Pinky circles",
    description:
      "Imagine drawing tiny circles with your pinky tip. Rotate clockwise for 8 slow reps, then counter-clockwise for 8. Focus on smooth, pain-free movement."
  }
];

const HEAT_OPTIONS = [
  {
    label: "Rub for warmth",
    details:
      "Rub both hands together briskly for 30–60 seconds, finishing with extra passes along the pinky’s length and knuckle."
  },
  {
    label: "Warm water rinse",
    details:
      "Run comfortably warm (never hot) water over your hands for 1–2 minutes while wiggling each finger to promote circulation."
  },
  {
    label: "Cozy mug or heat pack",
    details:
      "Cradle a warm (not too hot) mug or heat pack, focusing the pinky against the surface to gently raise tissue temperature."
  }
];

const ACTIVATION_CHECKLIST = [
  "Keep movements slow, smooth, and pain-free. Dial back if you notice discomfort.",
  "Breathe naturally and relax your shoulders to prevent tension creeping into the hand.",
  "Repeat the full warm-up 2–3 times during long practice or typing sessions.",
  "Stay hydrated; flexible tissues respond better to gentle stretching and heat."
];

export default function HomePage() {
  return (
    <main>
      <div className="content">
        <section className="hero">
          <span className="tag">Hand health</span>
          <h1>Warm up your pinky finger in minutes</h1>
          <p>
            A three-part routine blending warmth, gentle mobility, and mindful cues to un-stick a stiff
            pinky and prep for typing, instrument practice, gaming, or any fine-motor task.
          </p>
          <div className="cta-card">
            <span>3</span>
            <div>
              <strong>Three focused phases</strong>
              <p>Heat the tissues, mobilize the joints, then activate control with purposeful drills.</p>
            </div>
          </div>
        </section>

        <div className="grid">
          <section className="section">
            <h2>
              <span className="tag">Phase 1</span>Warm the whole hand (1–2 minutes)
            </h2>
            <ul className="list">
              {HEAT_OPTIONS.map((option) => (
                <li key={option.label}>
                  <strong>{option.label}</strong>
                  <p>{option.details}</p>
                </li>
              ))}
            </ul>
            <div className="tips">
              <strong>Pro Tip:</strong>
              <p>
                Monitor warmth by gently tapping the pinky pad with your thumb. When it feels supple—not
                hot—you&apos;re ready to move on.
              </p>
            </div>
          </section>

          <section className="section">
            <h2>
              <span className="tag">Phase 2</span>Gentle mobility for the pinky
            </h2>
            <div className="step-grid">
              {MOVEMENT_STEPS.map((step) => (
                <article className="step" key={step.title}>
                  <span>Mobility drill</span>
                  <strong>{step.title}</strong>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="section">
            <h2>
              <span className="tag">Phase 3</span>Activation &amp; finishing cues
            </h2>
            <div className="step-grid">
              <article className="step">
                <span>Activation</span>
                <strong>Pinky presses</strong>
                <p>
                  Press your pinky gently into the tip of your thumb for three slow counts, then release.
                  Repeat 8–10 times, focusing on precision over force.
                </p>
              </article>
              <article className="step">
                <span>Coordination</span>
                <strong>Rolling taps</strong>
                <p>
                  Drum your fingers from index to pinky then back. Keep the tempo even while letting the
                  pinky lead the return trip. Complete 3 rounds.
                </p>
              </article>
            </div>
            <ul className="tips">
              {ACTIVATION_CHECKLIST.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>

          <section className="section">
            <h2>
              <span className="tag">Need variety?</span>Try these refreshing swaps
            </h2>
            <ul className="list">
              <li>
                <strong>Desk-friendly reset</strong>
                <p>
                  Loop a hair tie around all five fingers. Gently stretch open for slow 5-second holds to
                  wake up the pinky abductors.
                </p>
              </li>
              <li>
                <strong>Instrument prep</strong>
                <p>
                  Air-play your instrument passage, exaggerating pinky extension while staying relaxed.
                  Follow with the activation drills above.
                </p>
              </li>
              <li>
                <strong>Mind-body cue</strong>
                <p>
                  Visualize fluid movement from your shoulder down to the pinky. Light neuromuscular priming
                  helps the brain recruit the finger more effectively.
                </p>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <footer className="footer">
        <p>
          Need more joint care ideas? Explore evidence-informed routines at{" "}
          <Link href="https://www.arthritis.org/health-wellness">Arthritis Foundation</Link>.
        </p>
      </footer>
    </main>
  );
}
