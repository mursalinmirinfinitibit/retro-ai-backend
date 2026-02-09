import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
  // App Configuration
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().default(5000),

  // Database Configuration
  DATABASE_URL: Joi.string().required(),

  // JWT Configuration
  JWT_SECRET: Joi.string().required().min(32),
  JWT_EXPIRES_IN: Joi.string().default('7d'),

  // Graphbit Configuration
  // OpenAI Configuration
  OPEN_AI_API_KEY: Joi.string().optional(),
  OPEN_AI_API_URL: Joi.string().optional(),
});
