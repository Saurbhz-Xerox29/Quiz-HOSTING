import { Link } from "react-router-dom";
import "../styles/landing.css";

export default function Landing() {
  return (
    <div className="landing">
      <header className="landing-header">
        <nav className="landing-nav">
          <div className="brand">
            <span className="brand-mark">Q</span>
            <span className="brand-name">QuizApp</span>
          </div>

          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#roles">For teachers & students</a>
          </div>

          <div className="nav-actions">
            <Link className="nav-link" to="/login">
              Log in
            </Link>
            <Link className="nav-cta" to="/register">
              Sign up
            </Link>
          </div>
        </nav>
      </header>

      <main className="landing-main">
        <section className="hero">
          <div className="hero-content">
            <h1>Welcome to Quizzes</h1>
            <p className="hero-subtitle">
              Create quizzes, attempt them instantly, and track results — all in
              one simple app.
            </p>

            <div className="hero-actions">
              <Link className="primary" to="/register">
                Get started
              </Link>
              <Link className="secondary" to="/login">
                Log in
              </Link>
            </div>
          </div>

          <div className="hero-panel" aria-hidden="true">
            <div className="panel-card">
              <div className="panel-row">
                <div className="dot" />
                <div className="bar w-60" />
              </div>
              <div className="panel-row">
                <div className="dot" />
                <div className="bar w-80" />
              </div>
              <div className="panel-row">
                <div className="dot" />
                <div className="bar w-50" />
              </div>
              <div className="panel-row">
                <div className="dot" />
                <div className="bar w-70" />
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <div className="section-head">
            <h2>Features</h2>
            <p className="section-subtitle">
              Everything you need to create, attempt, and track quizzes.
            </p>
          </div>

          <div className="cards floating">
            <div className="card">
              <div className="card-tag">Teacher</div>
              <h3>Quiz builder</h3>
              <p>Create quizzes with multiple questions and options.</p>
            </div>

            <div className="card">
              <div className="card-tag">Teacher</div>
              <h3>Correct answers</h3>
              <p>Set the right option per question for scoring.</p>
            </div>

            <div className="card">
              <div className="card-tag">Student</div>
              <h3>One‑click start</h3>
              <p>Pick a quiz from the dashboard and begin instantly.</p>
            </div>

            <div className="card">
              <div className="card-tag">Student</div>
              <h3>Simple submissions</h3>
              <p>Answer questions and submit in a clean attempt screen.</p>
            </div>

            <div className="card">
              <div className="card-tag">Results</div>
              <h3>Instant scoring</h3>
              <p>Get your score immediately after submitting.</p>
            </div>

            <div className="card">
              <div className="card-tag">Results</div>
              <h3>Attempt history</h3>
              <p>Review previous attempts and performance anytime.</p>
            </div>

            <div className="card">
              <div className="card-tag">Security</div>
              <h3>Secure auth</h3>
              <p>JWT-based login and role-based access control.</p>
            </div>

            <div className="card">
              <div className="card-tag">UX</div>
              <h3>Responsive UI</h3>
              <p>Works smoothly on desktop and mobile screens.</p>
            </div>
          </div>
        </section>

        <section id="how" className="section">
          <h2>How it works</h2>
          <ol className="steps">
            <li>Sign up as a teacher or student.</li>
            <li>Teachers create quizzes from the dashboard.</li>
            <li>Students pick a quiz, answer questions, and submit.</li>
            <li>Check results anytime from the results page.</li>
          </ol>
        </section>

        <section id="roles" className="section">
          <h2>For teachers & students</h2>
          <div className="split">
            <div className="split-card">
              <h3>Teachers</h3>
              <ul>
                <li>Create quizzes with multiple questions</li>
                <li>Set the correct answer per question</li>
              </ul>
            </div>
            <div className="split-card">
              <h3>Students</h3>
              <ul>
                <li>Attempt quizzes from the dashboard</li>
                <li>View results and scores</li>
              </ul>
            </div>
          </div>
        </section>

        <footer className="landing-footer">
          <p>QuizApp — built for learning.</p>
        </footer>
      </main>
    </div>
  );
}
