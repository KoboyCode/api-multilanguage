const express = require('express')
const { lang } = require('./lang')
const app = express()

// middleware set configuration response message by query lang
app.use((req, res, next) => {
  if (req?.query?.lang) {
    lang.setLocale(req.query.lang);
  } else {
    lang.setLocale('id');
    req.query.lang = 'id'
  }
  next();
})
app.get('/', (req, res) => {
  return res.json({
    language: lang.getLocale(),
    message: lang.__('hello')
  })
})

app.listen(1000, () => {
  console.log('application run in port 1000')
})