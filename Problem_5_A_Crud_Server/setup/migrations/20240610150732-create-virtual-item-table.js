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
    create table virtual_items
    (
        id          uuid      default uuid_generate_v1mc() not null primary key,
        user_id     uuid                                   not null REFERENCES users(id),
        name        varchar                                not null,
        description text,
        is_deleted  boolean                                default false,
        updated_by  uuid                                   not null,
        created_by  uuid                                   not null,
        created_at  timestamptz default now(),
        updated_at  timestamptz default now()
    );
  \n
  `)
}

exports.down = function (db) {
  return db.runSql('DROP TABLE IF EXISTS virtual_items')
}


exports._meta = {
  version: 1
}



