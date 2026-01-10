const dotenv = require('dotenv');
dotenv.config();

const required = ['MONGODB_URL', 'JWT_SECRET', 'REFRESH_SECRET', 'FRONTEND_ORIGINS'];
required.forEach(k => {
  if (!process.env[k]) {
    console.warn(`Missing env var: ${k}`);
  }
});

const env = {
  PORT: process.env.PORT,
  MONGODB_URL: process.env.MONGODB_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
  REFRESH_SECRET: process.env.REFRESH_SECRET,
  REFRESH_EXPIRES_IN: process.env.REFRESH_EXPIRES_IN ,
  FRONTEND_ORIGINS: process.env.FRONTEND_ORIGINS,
  NODE_ENV: process.env.NODE_ENV
};

module.exports = { env };
