import { Sequelize } from "sequelize";
import AdminUserModel from "./admin_user.cjs";
import TutionAdminUserModel from "./tutionadminuser.cjs";
import TutionDetailModel from "./tutiondetail.cjs";
import config from "../config/config.cjs";

//console.log("Database configuration:", config);

const sequelize = new Sequelize(config.development.database, "postgres", config.development.password, {
  host: "localhost",
  dialect: "postgres",
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Initialize models
db.AdminUser = AdminUserModel(sequelize, Sequelize.DataTypes);
db.TutionAdminUser = TutionAdminUserModel(sequelize, Sequelize.DataTypes);
db.TutionDetail = TutionDetailModel(sequelize, Sequelize.DataTypes);

// Call associations if defined
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

export default db;
