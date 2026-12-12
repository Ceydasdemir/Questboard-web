import { useState } from 'react';
import QuestForm from '../components/QuestForm';
import QuestCard from '../components/QuestCard';
import HeroBoard from '../components/HeroBoard';
import useLocalStorage from '../hooks/useLocalStorage';
import { PRIORITIES, STATUS_LABELS } from '../interfaces/quest';

const SEED = [
  { id: 'seed-1', title: 'Write the dragon API', description: 'Finish the CRUD endpoints', priority: 'high', assignee: 'Musa', status: 'completed', xp: 50, createdAt: '2026-12-10T09:00:00.000Z' },
  { id: 'seed-2', title: 'Test with Postman', description: 'Take screenshots of every endpoint', priority: 'medium', assignee: 'Ceyda', status: 'in_progress', xp: 25, createdAt: '2026-12-11T09:00:00.000Z' },
  { id: 'seed-3', title: 'Read the dungeon logs', description: '', priority: 'low', assignee: 'Ceyda', status: 'todo', xp: 10, createdAt: '2026-12-12T09:00:00.000Z' },
];
const FILTERS = ['all', 'todo', 'in_progress', 'completed'];

export default function QuestBoardPage() {
  const [quests, setQuests] = useLocalStorage('questboard:quests', SEED);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('all');

  // Add a new quest, or save changes when one is being edited
  function saveQuest(data) {
    const xp = PRIORITIES[data.priority].xp;
    if (editing) {
      setQuests(quests.map((q) => (q.id === editing.id ? { ...q, ...data, xp } : q)));
      setEditing(null);
    } else {
      const quest = { id: crypto.randomUUID(), ...data, status: 'todo', xp, createdAt: new Date().toISOString() };
      setQuests([quest, ...quests]);
    }
  }

  const changeStatus = (id, status) => setQuests(quests.map((q) => (q.id === id ? { ...q, status } : q)));

  function removeQuest(id) {
    setQuests(quests.filter((q) => q.id !== id));
    if (editing?.id === id) setEditing(null);
  }

  const visible = filter === 'all' ? quests : quests.filter((q) => q.status === filter);
  const count = (f) => (f === 'all' ? quests.length : quests.filter((q) => q.status === f).length);

  return (
    <main className="grid gap-6 lg:grid-cols-3">
      <section className="lg:col-span-2">
        <div className="mb-4 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`btn ${filter === f ? 'btn-green' : ''}`}
            >
              {f === 'all' ? 'All' : STATUS_LABELS[f]} ({count(f)})
            </button>
          ))}
        </div>
        {visible.length === 0 ? (
          <p className="panel p-8 text-center">
            No quests here. Post one with the form.
          </p>
        ) : (
          <ul className="space-y-3">
            {visible.map((q) => (
              <QuestCard key={q.id} quest={q} onStatusChange={changeStatus} onEdit={setEditing} onDelete={removeQuest} />
            ))}
          </ul>
        )}
      </section>
      <aside className="space-y-6">
        <QuestForm key={editing?.id ?? 'new'} editing={editing} onSubmit={saveQuest} onCancel={() => setEditing(null)} />
        <HeroBoard quests={quests} />
      </aside>
    </main>
  );
}
