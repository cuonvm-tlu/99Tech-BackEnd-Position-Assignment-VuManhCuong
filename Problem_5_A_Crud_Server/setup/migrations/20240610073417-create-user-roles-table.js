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
    create table user_roles
    (
        "user_id"   uuid not null constraint userroles_users_id_fk references users on update cascade on delete cascade,
        "role_name" text not null
    );
  \n
  `)
}

exports.down = function (db) {
  return db.runSql('DROP TABLE IF EXISTS user_roles')
}


exports._meta = {
  version: 1
}
