const express = require('express')
const fs = require('fs')
const morgan = require('morgan')
const path = require('path')
const port = 3000;

const app = express()

const accessLogStream = fs.createWriteStream(path.join(__dirname, 'access.log'), { flags: 'a' })
const accessLogStreamError = fs.createWriteStream(path.join(__dirname, 'error.log'), { flags: 'a' })


app.get('/', morgan('combined', { stream: accessLogStream }), function (req, res) {
  res.send('hello, world!')
})

app.use(morgan('combined', { stream: accessLogStreamError }), (req, res) => {
    res.status(404).send('Not Found');
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})