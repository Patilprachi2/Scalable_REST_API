const { Task } = require('../models');

exports.create = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const task = await Task.create({ title, description, userId: req.user.id });
    res.status(201).json(task);
  } catch (err) { next(err); }
}

exports.list = async (req, res, next) => {
  try {
    if (req.user.role === 'admin') {
      const tasks = await Task.findAll();
      return res.json(tasks);
    }
    const tasks = await Task.findAll({ where: { userId: req.user.id } });
    return res.json(tasks);
  } catch (err) { next(err); }
}

exports.get = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && task.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    return res.json(task);
  } catch (err) { next(err); }
}

exports.update = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && task.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await task.update(req.body);
    return res.json(task);
  } catch (err) { next(err); }
}

exports.remove = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && task.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await task.destroy();
    return res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
}
