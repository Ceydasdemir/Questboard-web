import { useState } from 'react';
import { PRIORITIES, STATUS_ICONS, STATUS_LABELS } from '../interfaces/quest';

const NEXT_STATUS = { todo: 'in_progress', in_progress: 'completed' };
const NEXT_LABEL = { todo: 'Start quest', in_progress: 'Complete' };

export default function QuestCard({ quest, onStatusChange, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const priority = PRIORITIES[quest.priority];
  const done = quest.status === 'completed';

  return (
    <li className={`panel p-4 odd:-rotate-[0.4deg] even:rotate-[0.4deg] ${done ? 'saturate-50' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className={`text-lg font-bold ${done ? 'line-through' : ''}`}>{STATUS_ICONS[quest.status]} {quest.title}</h3>
        <span className={`badge shrink-0 ${priority.badge}`}>{priority.stars} {quest.xp} XP</span>
      </div>
      {quest.description && <p className="mt-1">{quest.description}</p>}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm">
          Hero: <b>{quest.assignee}</b> · {STATUS_LABELS[quest.status]}
        </span>
        <div className="flex gap-2">
          {NEXT_STATUS[quest.status] && (
            <button onClick={() => onStatusChange(quest.id, NEXT_STATUS[quest.status])} className="btn btn-green">
              {NEXT_LABEL[quest.status]}
            </button>
          )}
          <button onClick={() => onEdit(quest)} className="btn">Edit</button>
          {confirming ? (
            <>
              <button onClick={() => onDelete(quest.id)} className="btn btn-red">Sure?</button>
              <button onClick={() => setConfirming(false)} className="btn">No</button>
            </>
          ) : (
            <button onClick={() => setConfirming(true)} className="btn">Delete</button>
          )}
        </div>
      </div>
    </li>
  );
}
