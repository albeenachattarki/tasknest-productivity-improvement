import { fetchScore } from '../services/api';
import { Award, CheckCircle2, Star } from 'lucide-react';

const ScoreWidget = ({ tasks }) => {
  const [score, setScore] = useState({
    value: 0,
    completedCount: 0,
    totalCount: 0,
    importantCompleted: 0,
    importantTotal: 0,
  });

  useEffect(() => {
    const getScore = async () => {
      try {
        const data = await fetchScore();
        setScore(data);
      } catch (err) {
        console.error('Error fetching score:', err);
      }
    };
    getScore();
  }, [tasks]);

  return (
    <section className="score-hero-card" aria-labelledby="score-title">
      <div className="score-hero-left">
        <p className="score-eyebrow">PRODUCTIVITY SCORE</p>
        <h2 id="score-title">Your progress is measurable</h2>
        <div className="score-big">
          {score.value}
          <span>/100</span>
        </div>
        <div className="score-progress-track" aria-hidden="true">
          <div className="score-progress-value" style={{ width: `${score.value}%` }} />
        </div>
        <p className="score-explanation">
          Completed tasks earn points. Important tasks count double, so the score reflects what matters most.
        </p>
      </div>
      <div className="score-hero-right">
        <div className="score-stat">
          <CheckCircle2 size={17} />
          <span>{score.completedCount} / {score.totalCount} tasks complete</span>
        </div>
        <div className="score-stat">
          <Star size={17} />
          <span>{score.importantCompleted} / {score.importantTotal} important complete</span>
        </div>
        <div className="logo-icon" style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', color: 'white' }}>
          <Award size={48} />
        </div>
      </div>
    </section>
  );
};

export default ScoreWidget;
