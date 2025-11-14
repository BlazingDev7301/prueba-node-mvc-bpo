const Joi = require('joi');

const createGestionSchema = Joi.object({
  clienteDocumento: Joi.string().required(),
  clienteNombre: Joi.string().required(),
  asesorId: Joi.string().required(),

  tipificacion: Joi.string()
    .valid(
      'Contacto Efectivo',
      'No Contacto',
      'Promesa de Pago',
      'Pago Realizado',
      'Refinanciación',
      'Información',
      'Escalamiento',
      'Otros'
    )
    .required(),

  subtipificacion: Joi.string().optional(),
  canalOficial: Joi.boolean().optional(),

  valorCompromiso: Joi.number().min(0).optional(),
  fechaCompromiso: Joi.date().optional(),

  observaciones: Joi.string().max(1000).optional(),
  recordingUrl: Joi.string().optional(),

  estado: Joi.string().valid('abierta', 'cerrada').optional(),
});

const updateGestionSchema = Joi.object({
  clienteDocumento: Joi.string(),
  clienteNombre: Joi.string(),
  asesorId: Joi.string(),

  tipificacion: Joi.string().valid(
    'Contacto Efectivo',
    'No Contacto',
    'Promesa de Pago',
    'Pago Realizado',
    'Refinanciación',
    'Información',
    'Escalamiento',
    'Otros'
  ),

  subtipificacion: Joi.string().optional(),
  canalOficial: Joi.boolean().optional(),
  valorCompromiso: Joi.number().min(0).optional(),
  fechaCompromiso: Joi.date().optional(),
  observaciones: Joi.string().max(1000).optional(),
  recordingUrl: Joi.string().optional(),
  estado: Joi.string().valid('abierta', 'cerrada'),
});

module.exports = {
  createGestionSchema,
  updateGestionSchema,
};
