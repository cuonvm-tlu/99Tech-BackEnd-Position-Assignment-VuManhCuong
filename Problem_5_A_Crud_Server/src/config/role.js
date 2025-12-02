const authorities = {
    virtualItem: {
        createVirtualItem: 'CREATE_VIRTUAL_ITEM',
        getVirtualItem: 'GET_VIRTUAL_ITEM',
        updateVirtualItem: 'UPDATE_VIRTUAL_ITEM',
        deleteVirtualItem: 'DELETE_VIRTUAL_ITEM'
    }
}

const roles = {
    admin: 'ADMIN',
    client: 'CLIENT'
}

module.exports = {
    roles,
    authorities
}