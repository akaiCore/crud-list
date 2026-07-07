import type { 
  CreateTaskBody,
  Task,
  TaskParams,
  UpdateTaskBody} from '../../models/task.js'
import type { FastifyInstance } from 'fastify'
import { randomUUID } from 'node:crypto'

const tasksList: Task[] = []

export async function tasks(app: FastifyInstance) {
  app.post<{ Body: CreateTaskBody }>('/tasks', async (request, reply) => {
  const { title, description } = request.body

    if (!title || !description) {
      return reply.status(400).send({
        error: 'Por favor, preencha todos os campos obrigatórios.',
      })
    }

    const id = randomUUID()
    const date = new Date().toISOString()

    const task = {
      id,
      title,
      description,
      completed_at: null,
      created_at: date,
      updated_at: date,
    }
    tasksList.push(task)

    return reply.status(201).send(task)
  })
  app.get('/tasks', async () => {
  return tasksList
})

app.put<{ Params: TaskParams; Body: UpdateTaskBody }>(
  '/tasks/:id',
  async (request, reply) => {
    const { id } = request.params
    const { title, description } = request.body

    const task = tasksList.find((task) => task.id === id)

    if (!task) {
      return reply.status(404).send({
        error: 'Task não encontrada.',
      })
    }

    if (title) {
      task.title = title
    }

    if (description) {
      task.description = description
    }

    task.updated_at = new Date().toISOString()

    return reply.send({
      message: 'Task atualizada com sucesso',
      task,
    })
  }
)
app.delete<{ Params: TaskParams }>(
  '/tasks/:id',
  async (request, reply) => {
    const { id } = request.params

    const taskIndex = tasksList.findIndex((task) => task.id === id)

    if (taskIndex === -1) {
      return reply.status(404).send({
        error: 'Task não encontrada.',
      })
    }

    tasksList.splice(taskIndex, 1)

    return reply.send({
      message: 'Task deletada com sucesso',
    })
  }
)
app.patch<{ Params: TaskParams }>(
  '/tasks/:id/complete',
  async (request, reply) => {
    const { id } = request.params

    const task = tasksList.find((task) => task.id === id)

    if (!task) {
      return reply.status(404).send({
        error: 'Task não encontrada.',
      })
    }

    if (task.completed_at) {
      task.completed_at = null
    } else {
      task.completed_at = new Date().toISOString()
    }

    task.updated_at = new Date().toISOString()

    return reply.send({
      message: 'Status da task atualizado com sucesso',
      task,
    })
  }
)
}