const { Op } = require('sequelize');
const Gestion = require('../models/gestion.model');

class GestionService {
  async create(data) {
    return await Gestion.create(data);
  }

  async findAll(query) {
    const {
      page = 1,
      limit = 10,
      q,
      tipificacion,
      asesorId,
      desde,
      hasta,
    } = query;

    const offset = (page - 1) * limit;

    const where = {};

    if (q) {
      where[Op.or] = [
        { clienteNombre: { [Op.like]: `%${q}%` } },
        { clienteDocumento: { [Op.like]: `%${q}%` } },
      ];
    }

    if (tipificacion) {
      where.tipificacion = tipificacion;
    }

    if (asesorId) {
      where.asesorId = asesorId;
    }

    if (desde && hasta) {
      where.createdAt = {
        [Op.between]: [new Date(desde), new Date(hasta)],
      };
    }

    const { rows, count } = await Gestion.findAndCountAll({
      where,
      limit: Number(limit),
      offset,
      order: [['createdAt', 'DESC']],
    });

    return {
      data: rows,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: count,
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  async findOne(id) {
    const gestion = await Gestion.findByPk(id);
    if (!gestion) {
      const error = new Error('Gestión no encontrada');
      error.status = 404;
      throw error;
    }
    return gestion;
  }

  async update(id, data) {
    const gestion = await this.findOne(id);
    return await gestion.update(data);
  }

  async updatePartial(id, data) {
    const gestion = await this.findOne(id);
    return await gestion.update(data);
  }

  async delete(id) {
    const gestion = await this.findOne(id);
    gestion.estado = 'cerrada';
    return gestion.save();
  }
}

module.exports = new GestionService();
