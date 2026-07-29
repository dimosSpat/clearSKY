/**
 * ============================================================
 * User Model
 * ============================================================
 *
 * This model represents a user in the authentication service.
 *
 * The Authentication Service is responsible for:
 * - Registering users
 * - Logging users in
 * - Storing hashed passwords
 * - Managing roles
 *
 * More detailed profile information (address, phone, etc.)
 * belongs in the User Service.
 */

const { DataTypes } = require("sequelize");
const bcrypt = require("bcrypt");
const sequelize = require("../config/database");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    role: {
      type: DataTypes.ENUM(
        "STUDENT",
        "INSTRUCTOR",
        "ADMIN"
      ),
      allowNull: false,
      defaultValue: "STUDENT",
    },
  },
  {
    tableName: "users",
    timestamps: true,
  }
);

/**
 * ============================================================
 * Hash the password before saving it.
 *
 * Hooks allow us to run code automatically
 * before or after certain database operations.
 * ============================================================
 */
User.beforeCreate(async (user) => {
  const salt = await bcrypt.genSalt(10);

  user.password = await bcrypt.hash(
    user.password,
    salt
  );
});

/**
 * ============================================================
 * Compare a plain-text password with the stored hash.
 * ============================================================
 */
User.prototype.comparePassword = async function (
  candidatePassword
) {
  return await bcrypt.compare(
    candidatePassword,
    this.password
  );
};

module.exports = User;