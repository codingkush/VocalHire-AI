// Each copy fills the viewport at a compact spacing so the scroll can loop.
const repetitions = [0, 1, 2, 3, 4];
const edgeWords = {
  left: ["Practice", "Speak", "Reflect"],
  right: ["Clarity", "Confidence", "Progress"],
};

export default function DashboardSideText() {
  return Object.entries(edgeWords).map(([side, words]) => (
    <div aria-hidden="true" className={`vh-side-text vh-side-text-${side}`} key={side}>
      <div className="vh-side-text-track">
        {[0, 1].map(copy => (
          <div className="vh-side-text-repeat" key={copy}>
            {repetitions.flatMap(repeat => words.map(word => <span key={repeat + word}>{word}</span>))}
          </div>
        ))}
      </div>
    </div>
  ));
}
