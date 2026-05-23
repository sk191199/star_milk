const Sequelize = require("sequelize");
const dotenv = require("dotenv");
dotenv.config();

// import models below
const UserModel  = require("../model/user.model");
const CustomerDetailsModel = require("../model/customerdetails.model")


const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_USER,
    {
        host : process.env.DB_HOST,
        dailect : "mysql",
        port : process.env.DB_PORT
    }
)

// define models below
const models = {
    User : UserModel(sequelize, Sequelize),
    CustomterDetails = CustomerDetailsModel(sequelize, Sequelize),
}

// Set up associations
Object.keys(models).forEach(modelName => {
    if (models[modelName].associate) {
        models[modelName].associate(models);
    }
});

const connection = {}

const connectToDatabase = async () => {
    try {
        if(connection.isConnected){
            console.log("=> using existing connection")
            return {...models, sequelize}
        }
        await sequelize.authenticate();
        await sequelize.sync();
        connection.isConnected = true;
        console.log("=> create new connection")
        return {...models, sequelize}
        
    } catch (error) {
        console.log("=> connection error", error)
        throw error
    }
}

module.exports = {sequelize, connectToDatabase}