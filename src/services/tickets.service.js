import * as ticketsRepository from '../repositories/tickets.repository.js';
import * as categoriesRepository from '../repositories/categories.repository.js';
import { AppError } from '../utils/AppError.js';

export function getAll() {
  return ticketsRepository.findAll();
}

export function getById(id) {
  const ticket = ticketsRepository.findById(id);
  if (!ticket) {
    throw new AppError('Ticket not found', 404);
  }
  return ticket;
}

export function create(data) {
  const category = categoriesRepository.findById(data.categoryId);
  if (!category) {
    throw new AppError('Category not found', 404);
  }

  return ticketsRepository.create({ ...data, status: 'open' });
}

export function update(id, data) {
  getById(id);

  if (data.categoryId !== undefined) {
    const category = categoriesRepository.findById(data.categoryId);
    if (!category) {
      throw new AppError('Category not found', 404);
    }
  }

  return ticketsRepository.update(id, data);
}

export function remove(id) {
  getById(id);
  ticketsRepository.remove(id);
}
