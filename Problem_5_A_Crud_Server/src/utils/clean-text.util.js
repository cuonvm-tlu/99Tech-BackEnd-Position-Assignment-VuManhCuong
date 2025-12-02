const cleanText = (text) => {
    let value = text || ''
    return value.trim().toLowerCase()
}

exports.cleanText = cleanText
