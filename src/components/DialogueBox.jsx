export default function DialogueBox({ introduction }) {
  return (
    <header className="hero-dialogue">
      <div className="hero-dialogue__box">
        <h1 id="home-title">{introduction.greeting}</h1>
        <p>
          {introduction.lines.map((line) => <span key={line}>{line}</span>)}
        </p>
      </div>
    </header>
  )
}
