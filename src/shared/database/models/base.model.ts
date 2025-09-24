import {
  Model,
  Column,
  DataType,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';

export abstract class BaseModel extends Model {
  // Универсальный первичный ключ (можно легко изменить на INTEGER)
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4, // Используем встроенный V4
    primaryKey: true,
  })
  declare id: string;

  // Стандартные временные метки
  @CreatedAt
  @Column({ field: 'created_at' })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  declare updatedAt: Date;

  // Опционально: для мягкого удаления (soft delete)
  @Column({
    type: DataType.DATE,
    field: 'deleted_at',
    allowNull: true,
  })
  declare deletedAt: Date | null;
}
