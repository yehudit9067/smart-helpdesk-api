import * as categoriesRepository from '../repositories/categories.repository.js';
import * as ticketsRepository from '../repositories/tickets.repository.js';
import { AppError } from '../utils/AppError.js';

export function getAll() {
  return categoriesRepository.findAll();
}

export function getById(id) {
  const category = categoriesRepository.findById(id);
  if (!category) {
    throw new AppError('Category not found', 404);
  }
  return category;
}

export function create(data) {
  return categoriesRepository.create(data);
}

export function update(id, data) {
  getById(id);
  return categoriesRepository.update(id, data);
}

export function remove(id) {
  getById(id);

  const ticketsInCategory = ticketsRepository.findByCategoryId(id);
  if (ticketsInCategory.length > 0) {
    throw new AppError('Cannot delete category with existing tickets', 409);
  }

  categoriesRepository.remove(id);
}
