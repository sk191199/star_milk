const { toDefaultValue } = require("sequelize/lib/utils")


module.exports = (sequelize, DataTypes) => {
    const CustomerDetail = sequelize.define(
        "CustomerDetail",
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement : true,
                allowNull: false,
            },
            user_id : {
                type: DataTypes.INTEGER,
                allowNull : false,

                reference : {
                    model : "users" ,//table name
                    key : "id",
                },

                onUpdate  : "CASCADE",
                onDelete : "CASCADE",

            },
            shift : {
                type : DataTypes.ENUM("morning", "evening"),
                allowNull: false,
                defaultValue:"morning"
            },
            quantity : {
                type : DataTypes.ENUM("0.5", "1", "1.5", "2"),
                allowNull:"flase",
                defaultValue : "1"

            }
        },
        {
            timestamps : true,
            tableName : "customer_details",
            engine : "InnoDB"

        }
    )

    CustomerDetail.associate = (models) => {
        CustomerDetail.belongsTo(models.User, {
            foreignKey:"user_id",
            as : "user"
        })
    }
}