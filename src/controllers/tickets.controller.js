import * as ticketsService from '../services/tickets.service.js';

export function getAll(req, res) {
  const tickets = ticketsService.getAll();
  res.json(tickets);
}

export async function getById(req, res) {
  const ticket = ticketsService.getById(Number(req.params.id));
  res.json(ticket);
}

export async function create(req, res) {
  const ticket = ticketsService.create(req.body);
  res.status(201).json(ticket);
}

export async function update(req, res) {
  const ticket = ticketsService.update(Number(req.params.id), req.body);
  res.json(ticket);
}

export async function remove(req, res) {
  ticketsService.remove(Number(req.params.id));
  res.status(204).end();
}
