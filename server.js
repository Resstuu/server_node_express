const express = require('express')
const auth = require('./middleware/auth')
const port = 3000
const app = express()
const StudentsRoute = require('./routes/students.route')
const db = require('./db/db')
app.use(express.json())
app.use("/service/student", StudentsRoute)

app.post('/auth', auth, (request, response) => {
    response.send({
        'message': 'You are authenticated'
    })
})

app.get('/teachers', (request, response) => {
    response.send('Hello Teachers!')
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})