import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('meu_banco', 'user', 'password', {
  host: 'db', // Nome do serviço no docker-compose
  dialect: 'postgres',
  logging: false,
});

export default sequelize;