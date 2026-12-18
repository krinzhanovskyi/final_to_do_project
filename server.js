import express from 'express'
import 'dotenv/config'
import session from 'express-session'

import taskRouter from './routers/taskRouter.js'
import authRouter from './routers/authRouter.js'
import { requiredAuth } from './middlewares/authMiddleware.js'

import swaggerUi from 'swagger-ui-express'
import fs from 'node:fs'

const app = express()
const port = 3000

app.use(express.json())

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 60 * 60 * 1000
    }
  })
)

app.use('/tasks', requiredAuth, taskRouter)
app.use('/', authRouter)

const swaggerDocument = JSON.parse(
  fs.readFileSync(new URL('./swagger.json', import.meta.url), 'utf8')
)

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

app.listen(port, () => {
  console.log(`Server started on port ${port}`)
  console.log(`http://localhost:${port}/`)
})
