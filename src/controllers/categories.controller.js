import * as categoriesService from '../services/categories.service.js';

export function getAll(req, res) {
  const categories = categoriesService.getAll();
  res.json(categories);
}

export async function getById(req, res) {
  const category = categoriesService.getById(Number(req.params.id));
  res.json(category);
}

export async function create(req, res) {
  const category = categoriesService.create(req.body);
  res.status(201).json(category);
}

export async function update(req, res) {
  const category = categoriesService.update(Number(req.params.id), req.body);
  res.json(category);
}

export async function remove(req, res) {
  categoriesService.remove(Number(req.params.id));
  res.status(204).end();
}
