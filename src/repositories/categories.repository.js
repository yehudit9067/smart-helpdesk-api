let categories = [
  { id: 1, name: '[שם קטגוריה 1]', description: '[תיאור]' },
  { id: 2, name: '[שם קטגוריה 2]', description: '[תיאור]' },
];

let nextId = 3;

export function findAll() {
  return categories;
}

export function findById(id) {
  return categories.find((c) => c.id === id);
}

export function create({ name, description }) {
  const category = { id: nextId++, name, description };
  categories.push(category);
  return category;
}

export function update(id, { name, description }) {
  const index = categories.findIndex((c) => c.id === id);
  if (index === -1) return undefined;

  const updated = { ...categories[index], name, description };
  categories[index] = updated;
  return updated;
}

export function remove(id) {
  const index = categories.findIndex((c) => c.id === id);
  if (index === -1) return false;

  categories.splice(index, 1);
  return true;
}
