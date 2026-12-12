import { XP_PER_LEVEL } from '../interfaces/quest';

// Builds a leaderboard from completed quests only.
function buildHeroes(quests) {
  const heroes = {};
  for (const q of quests) {
    if (q.status !== 'completed') continue;
    heroes[q.assignee] ??= { name: q.assignee, xp: 0, quests: 0 };
    heroes[q.assignee].xp += q.xp;
    heroes[q.assignee].quests += 1;
  }
  return Object.values(heroes).sort((a, b) => b.xp - a.xp);
}

export default function HeroBoard({ quests }) {
  const heroes = buildHeroes(quests);

  return (
    <section className="panel p-4">
      <h2 className="font-pixel text-xs text-wood-dark">🧑‍🌾 HEROES</h2>
      {heroes.length === 0 ? (
        <p className="mt-3">No hero has finished a quest yet.</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {heroes.map((h) => (
            <li key={h.name}>
              <div className="flex justify-between">
                <b>{h.name}</b>
                <span>Lv {Math.floor(h.xp / XP_PER_LEVEL) + 1} · {h.xp} XP</span>
              </div>
              <div className="mt-1 h-4 border-[3px] border-wood-dark bg-[#3b2410]">
                <div className="h-full bg-[#7cc24f]" style={{ width: `${h.xp % XP_PER_LEVEL}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
