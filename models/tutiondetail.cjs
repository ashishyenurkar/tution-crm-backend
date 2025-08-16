'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class TutionDetail extends Model {
    static associate(models) {
      // Each tution belongs to one user
      TutionDetail.belongsTo(models.TutionAdminUser, {
        foreignKey: 'user_id',
        as: 'user'
      });
    }
  }
  TutionDetail.init({
    tution_name: DataTypes.STRING,
    address: DataTypes.TEXT,
    user_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'tution_admin_user',
        key: 'id'
      },
      onDelete: 'CASCADE'
    }
  }, {
    sequelize,
    modelName: 'TutionDetail',
    tableName: 'tution_details'
  });
  return TutionDetail;
};
