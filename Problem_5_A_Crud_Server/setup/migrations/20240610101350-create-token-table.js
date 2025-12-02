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
    create table tokens
    (
        id          uuid      default uuid_generate_v1mc() not null primary key,
        token       text                                   not null,
        user_id     uuid                                   not null,
        created_at  timestamptz default now(),
        updated_at  timestamptz default now(),
        type        varchar,
        blacklisted boolean,
        expires     timestamp
    );
  \n
  `)
}

exports.down = function (db) {
  return db.runSql('DROP TABLE IF EXISTS tokens')
}


exports._meta = {
  version: 1
}



