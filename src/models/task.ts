export interface Task {
  id: string
  title: string
  description: string
  completed_at: string | null
  created_at: string
  updated_at: string
}
export interface CreateTaskBody {
  title: string
  description: string
}
export interface TaskParams {
  id: string
}
export interface UpdateTaskBody {
  title?: string
  description?: string
}

