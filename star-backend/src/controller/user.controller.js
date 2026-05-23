const { connectToDatabase } = require("../config/db");

const bcrypt = require("bcrypt");
const SALT_ROUNDS = 10;
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

//register user or customer
const registerUser = async (req, res) => {
  try {
    const { User } = await connectToDatabase();
    const { email, password, ...rest } = req.body;

    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User already Existed with this Email" });
    }

    // hashing password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const newUser = await User.create({
      email,
      password: hashedPassword,
      ...rest,
    });
    //remove password from response
    const userData = newUser.toJSON();
    delete userData.password;

    return res
      .status(200)
      .json({ message: "User register successfully", user: userData });
  } catch (error) {
    console.log("Register user error", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
