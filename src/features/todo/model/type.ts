import type { ToDo } from '../../../entities/todo'

export type ToDoStore = {
	todos: ToDo[]
	addTodo: (data: {title: string, description: string}) => void
	removeToDo: (id: number) => void
	updateToDo: (data: { id: number; title: string; description: string; completed: boolean }) => void
	toggleToDo: (id: number) => void
	clearCompleted: () => void
}
