const gestionService = require('../services/gestion.service');

class GestionController {
  async create(req, res, next) {
    try {
      const gestion = await gestionService.create(req.body);
      res.status(201).json(gestion);
    } catch (error) {
      next(error);
    }
  }

  async findAll(req, res, next) {
    try {
      const result = await gestionService.findAll(req.query);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async findOne(req, res, next) {
    try {
      const { id } = req.params;
      const gestion = await gestionService.findOne(id);
      res.json(gestion);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const gestion = await gestionService.update(id, req.body);
      res.json(gestion);
    } catch (error) {
      next(error);
    }
  }

  async updatePartial(req, res, next) {
    try {
      const { id } = req.params;
      const gestion = await gestionService.updatePartial(id, req.body);
      res.json(gestion);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const gestion = await gestionService.delete(id);
      res.json({
        message: 'Gestión cerrada (borrado lógico)',
        gestion,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new GestionController();
