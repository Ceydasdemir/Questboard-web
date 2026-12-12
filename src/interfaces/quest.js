/**
 * @typedef {Object} Quest
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {'low'|'medium'|'high'} priority
 * @property {string} assignee   the hero who took the quest
 * @property {'todo'|'in_progress'|'completed'} status
 * @property {number} xp
 * @property {string} createdAt  ISO date
 */

export const PRIORITIES = {
  low: { label: 'Easy', stars: '★', xp: 10, badge: 'bg-[#a8d86e]' },
  medium: { label: 'Normal', stars: '★★', xp: 25, badge: 'bg-[#f5d36b]' },
  high: { label: 'Hard', stars: '★★★', xp: 50, badge: 'bg-[#f08a6b]' },
};

export const STATUS_LABELS = {
  todo: 'To do',
  in_progress: 'In progress',
  completed: 'Completed',
};

export const XP_PER_LEVEL = 100;

export const STATUS_ICONS = { todo: '📜', in_progress: '🔨', completed: '✅' };
