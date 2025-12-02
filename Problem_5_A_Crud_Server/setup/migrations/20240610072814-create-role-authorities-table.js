'use strict'

var dbm
var type
var seed

/**
 * We receive the dbmigrate dependency from dbmigrate initially.
 * This enables us to not have to rely on NODE_PATH.
 */
exports.setup = function (options, seedLink) {
  dbm = options.dbmigrate
  type = dbm.dataType
  seed = seedLink
}

exports.up = function (db) {
  return db.runSql(`
  \n
  create table role_authorities
  (
      "role_name"      text not null,
      "authority_name" text not null,
      constraint role_authorities_pk primary key ("role_name", "authority_name")
  );
  \n
  `)
}

exports.down = function (db) {
  return db.runSql('DROP TABLE IF EXISTS role_authorities')
}


exports._meta = {
  version: 1
}
