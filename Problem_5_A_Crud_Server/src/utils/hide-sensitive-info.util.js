const sensitiveFields = ['password']

const hideSensitive = (data) => {
  const clone = { ...data }
  Object.keys(clone).forEach((key) => {
    if (clone[key] && typeof clone[key] === 'object') {
      clone[key] = hideSensitive(clone[key])
    }
    if (sensitiveFields.includes(key)) {
      clone[key] = '**Censored**'
    }
  })
  return clone
}

module.exports = {
  hideSensitive
}
