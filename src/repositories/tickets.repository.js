let tickets = [
  {
    id: 1,
    title: '[כותרת 1]',
    description: '[תיאור 1]',
    categoryId: 1,
    priority: 'high',
    status: 'open',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 2,
    title: '[כותרת 2]',
    description: '[תיאור 2]',
    categoryId: 2,
    priority: 'medium',
    status: 'in_progress',
    createdAt: '2026-01-02T00:00:00.000Z',
  },
];

let nextId = 3;

export function findAll() {
  return tickets;
}

export function findById(id) {
  return tickets.find((t) => t.id === id);
}

export function findByCategoryId(categoryId) {
  return tickets.filter((t) => t.categoryId === categoryId);
}

export function create(data) {
  const ticket = {
    id: nextId++,
    ...data,
    createdAt: new Date().toISOString(),
  };
  tickets.push(ticket);
  return ticket;
}

export function update(id, data) {
  const index = tickets.findIndex((t) => t.id === id);
  if (index === -1) return undefined;

  const updated = { ...tickets[index], ...data };
  tickets[index] = updated;
  return updated;
}

export function remove(id) {
  const index = tickets.findIndex((t) => t.id === id);
  if (index === -1) return false;

  tickets.splice(index, 1);
  return true;
}
