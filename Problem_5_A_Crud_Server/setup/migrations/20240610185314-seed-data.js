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
    INSERT INTO public.authorities (name) VALUES ('UPDATE_VIRTUAL_ITEM');
    INSERT INTO public.authorities (name) VALUES ('GET_VIRTUAL_ITEM');
    INSERT INTO public.authorities (name) VALUES ('DELETE_VIRTUAL_ITEM');
    INSERT INTO public.authorities (name) VALUES ('CREATE_VIRTUAL_ITEM');
    INSERT INTO public.roles (name) VALUES ('CLIENT');
    INSERT INTO public.role_authorities (role_name, authority_name) VALUES ('CLIENT', 'CREATE_VIRTUAL_ITEM');
    INSERT INTO public.role_authorities (role_name, authority_name) VALUES ('CLIENT', 'GET_VIRTUAL_ITEM');
    INSERT INTO public.role_authorities (role_name, authority_name) VALUES ('CLIENT', 'UPDATE_VIRTUAL_ITEM');
    INSERT INTO public.role_authorities (role_name, authority_name) VALUES ('CLIENT', 'DELETE_VIRTUAL_ITEM')
  \n
  `)
}


exports._meta = {
  version: 1
}



