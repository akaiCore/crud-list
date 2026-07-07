import fastify from "fastify";
import { tasks } from "./http/routes/tasks.js";

export const app = fastify()

app.register(tasks)