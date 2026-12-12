import { useState } from 'react';
import { PRIORITIES } from '../interfaces/quest';

const EMPTY = { title: '', description: '', priority: 'medium', assignee: '' };

export default function QuestForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    editing
      ? { title: editing.title, description: editing.description, priority: editing.priority, assignee: editing.assignee }
      : EMPTY
  );
  const [errors, setErrors] = useState({});
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    if (form.title.trim().length < 3) found.title = 'Title needs at least 3 characters';
    if (form.assignee.trim().length < 2) found.assignee = 'Hero name needs at least 2 characters';
    setErrors(found);
    if (Object.keys(found).length) return;
    onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      assignee: form.assignee.trim(),
    });
    if (!editing) setForm(EMPTY);
  }

  return (
    <form onSubmit={handleSubmit} className="panel space-y-3 p-4">
      <h2 className="font-pixel text-xs text-wood-dark">{editing ? '✏️ EDIT QUEST' : '📌 NEW QUEST'}</h2>
      <div>
        <input className="field" placeholder="Quest title" value={form.title} onChange={set('title')} />
        {errors.title && <p className="mt-1 text-sm text-[#b02a1a]">{errors.title}</p>}
      </div>
      <textarea className="field" rows={2} placeholder="Description (optional)" value={form.description} onChange={set('description')} />
      <div className="grid grid-cols-2 gap-3">
        <select className="field" value={form.priority} onChange={set('priority')}>
          {Object.entries(PRIORITIES).map(([key, p]) => (
            <option key={key} value={key}>{p.stars} {p.label}</option>
          ))}
        </select>
        <div>
          <input className="field" placeholder="Hero name" value={form.assignee} onChange={set('assignee')} />
          {errors.assignee && <p className="mt-1 text-sm text-[#b02a1a]">{errors.assignee}</p>}
        </div>
      </div>
      <div className="flex gap-2">
        <button type="submit" className="btn btn-green flex-1 py-1.5">{editing ? 'Save changes' : 'Post quest'}</button>
        {editing && <button type="button" onClick={onCancel} className="btn">Cancel</button>}
      </div>
    </form>
  );
}
