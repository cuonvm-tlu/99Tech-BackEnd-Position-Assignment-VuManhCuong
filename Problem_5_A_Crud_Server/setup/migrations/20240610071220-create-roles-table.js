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
    create table roles
    (
        name       text not null primary key,
        created_at timestamptz default now(),
        updated_at timestamptz default now()
    );  
  \n
  `)
}

exports.down = function (db) {
  return db.runSql('DROP TABLE IF EXISTS roles')
}


exports._meta = {
  version: 1
}
