// index.js
const path = require('path')
/**
 * require I18n with capital I as constructor
 */
const { I18n } = require('i18n')

/**
 * create a new instance with it's configuration
 * default language id
 */
const language = 'id'
const lang = new I18n({
  locales: ['id', 'en'],
  defaultLocale: language,
  directory: path.join(__dirname, 'locales')
})

module.exports = {
  lang
}