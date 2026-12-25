import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSimulations, getSetup } from '../api';
import { IMAGES } from '../constants/images';
import { useAuth } from '../auth';

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [recentSims, setRecentSims] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    getSimulations().then(setRecentSims).catch(() => setError('Could not load simulations. Is the server running?'));
  }, [user]);

  const enter = (path) => navigate(user ? path : '/login', { state: { from: path } });

  async function quickSimulate() {
    if (!user) return enter('/simulate');
    try {
      const setup = await getSetup();
      if (setup && setup.wrestlers?.length === 30) navigate('/simulate');
      else { alert('Please build a Royal Rumble setup first!'); navigate('/builder'); }
    } catch { alert('Server not connected. Start the backend first!'); }
  }

  const features = [
    { image: IMAGES.buildRoster, icon: '✦', title: 'Build your dream Rumble', text: 'Choose the superstars, set entry numbers and create your own 30-person match.', action: 'Start building', path: '/builder' },
    { image: IMAGES.aiPredictions, icon: '◈', title: 'Challenge the odds', text: 'Explore AI-powered win probabilities and compare the top contenders.', action: 'Explore predictions', path: '/predictions' },
    { image: IMAGES.runSimulation, icon: '⚡', title: 'Feel every elimination', text: 'Run a Royal Rumble simulation and watch the match unfold.', action: 'Run simulation', path: '/simulate' },
    { image: IMAGES.seeResults, icon: '🏆', title: 'Own the outcome', text: 'Review winners, match stats and your simulation history.', action: 'View results', path: '/results' }
  ];

  return (
    <>
      <section className="hero hero-modern">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-content">
          <div className="eyebrow"><span className="live-dot" /> THE ROAD TO THE MAIN EVENT</div>
          <h1>THE RUMBLE<br /><em>IS YOURS.</em></h1>
          <p>Build your dream lineup. Test your instincts. Predict who will outlast 29 others and claim the spotlight.</p>
          <div className="cta-buttons">
            <button className="btn btn-primary btn-large" onClick={() => enter('/builder')}>{user ? 'Build Your Rumble' : 'Enter the Arena'} <span>↗</span></button>
            <button className="btn btn-secondary btn-large" onClick={() => enter('/predictions')}>Explore AI Predictions</button>
          </div>
          <div className="hero-footnote"><span>30 SUPERSTARS</span><i /> <span>ONE WINNER</span><i /> <span>YOUR CALL</span></div>
        </div>
        <div className="hero-stamp"><strong>ROYAL</strong><span>RUMBLE</span><small>2027 · PREDICTOR</small></div>
      </section>

      <section className="intro-row" id="how-it-works">
        <div><span className="section-kicker">YOUR MATCH. YOUR RULES.</span><h2>Make every pick<br />feel like a <em>main event.</em></h2></div>
        <p>Rumble Atlas turns every prediction into a showdown. Create a lineup, experiment with entry numbers and see how your choices stack up against the numbers.</p>
      </section>

      <section className="features features-modern" id="features">
        {features.map((feature, i) => (
          <article className="feature-card feature-modern-card" key={feature.title}>
            <div className="feature-visual"><img src={feature.image} alt="" /><span className="feature-index">0{i + 1}</span><span className="feature-icon">{feature.icon}</span></div>
            <div className="feature-copy"><h3>{feature.title}</h3><p>{feature.text}</p><button className="text-action" onClick={() => enter(feature.path)}>{feature.action} <span>→</span></button></div>
          </article>
        ))}
      </section>

      <section className="arena-banner">
        <div><span className="section-kicker">READY WHEN YOU ARE</span><h2>{user ? 'The arena is waiting.' : 'Your prediction starts here.'}</h2><p>{user ? 'Jump back in and shape your next Royal Rumble.' : 'Create an account or sign in to save your lineups, simulations and results.'}</p></div>
        <button className="btn btn-primary btn-large" onClick={() => enter('/builder')}>{user ? 'Open Builder' : 'Get Started'} <span>↗</span></button>
      </section>

      {user && <>
        {error && <div className="error-msg">{error}</div>}
        <h2 className="section-title">Your recent simulations</h2>
        <div className="simulations-grid">
          {recentSims.length === 0 ? <div className="sim-card"><h3>No simulations yet</h3><p>Build your first lineup and make history.</p><button className="btn" onClick={() => navigate('/builder')}>Start building</button></div> :
            recentSims.slice(0, 3).map((sim, i) => <div key={sim._id || i} className="sim-card"><h3>🏆 {sim.winner}</h3><p>Duration: {Math.floor(sim.matchDuration)} min</p><p>Eliminations: {sim.mostEliminations}</p><p><small>{new Date(sim.createdAt).toLocaleString()}</small></p><button className="btn" onClick={() => navigate('/results')}>View results</button></div>)}
        </div>
      </>}
    </>
  );
}
