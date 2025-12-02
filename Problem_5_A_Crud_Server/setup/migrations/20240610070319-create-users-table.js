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
    create table users
    (
        id                       uuid      default uuid_generate_v1mc() not null    primary key,
        name                     text                                   not null,
        email                    text                                   not null    unique,
        phone                    text,
        active                   boolean,
        password                 text,
        created_at               timestamptz default now(),
        updated_at               timestamptz default now()
    ); 
  \n
  `)
}

exports.down = function (db) {
  return db.runSql('DROP TABLE IF EXISTS users')
}

exports._meta = {
  version: 1
}
