import cors from 'cors';
import express, { Request, Response } from 'express';
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from './database.js';

// 1. Definimos os atributos do modelo
interface UserAttributes {
  id: number;
  username: string;
}

// 2. Definimos quais atributos são opcionais na criação (o ID o banco gera sozinho)
interface UserCreationAttributes extends Optional<UserAttributes, 'id'> {}

// 3. Criamos a classe do Modelo estendendo a base do Sequelize
class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  declare id: number;
  declare username: string;
}

// Inicializa o modelo
User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'User',
  }
);

const app = express();
app.use(cors());
app.use(express.json());

// Rotas Tipadas
app.get('/users', async (_req: Request, res: Response) => {
  const users = await User.findAll();
  res.json(users);
});

app.post('/users', async (req: Request, res: Response) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: 'Erro ao criar usuário' });
  }
});

const start = async () => {
  try {
    // Autentica e sincroniza
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    app.listen(3000, '0.0.0.0', () => console.log('🚀 API rodando na porta 3000 (TS)'));
  } catch (e) {
    console.error('❌ Falha ao iniciar:', e);
  }
};

start();