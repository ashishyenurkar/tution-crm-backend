'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class TutionAdminUser extends Model {
    static associate(models) {
      // One user can manage many tutions
      TutionAdminUser.hasMany(models.TutionDetail, {
        foreignKey: 'user_id',
        as: 'tutions'
      });
    }
  }
  TutionAdminUser.init({
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    role: DataTypes.ENUM('admin', 'teacher_admin'),
    status: DataTypes.ENUM('active', 'inactive')
  }, {
    sequelize,
    modelName: 'TutionAdminUser',
    tableName: 'tution_admin_user'
  });
  return TutionAdminUser;
};
