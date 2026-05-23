module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      email: {
        type: DataTypes.STRING(200),
        allowNull: false,
        unique: true,
      },

      password: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },

      phone: {
        type: DataTypes.STRING(15),
        allowNull: false,
      },

      role: {
        type: DataTypes.ENUM("admin", "customer"),
        defaultValue: "customer",
      },
    },
    {
      tableName: "users",
      timestamps: true,
      engine : "InnoDB",
    }
  );

  User.associate = (models) => {
    User.hasOne(models.CustomerDetail, {
      foreignKey: "user_id",
      as: "customerDetail",
      onDelete: "CASCADE",
    });
  };

  return User;
};