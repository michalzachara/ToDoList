import { create } from 'zustand'
import type { ToDoStore } from './type'

export const useToDo = create<ToDoStore>(set => ({
	todos: [],
	addTodo: data =>
		set(state => ({
			todos: [
				...state.todos,
				{
					id: Date.now(),
					title: data.title,
					description: data.description,
					completed: false,
					createdAt: new Date().toISOString(),
				},
			],
		})),
	removeToDo: id =>
		set(state => ({
			todos: state.todos.filter(todo => todo.id !== id),
		})),
	updateToDo: data =>
		set(state => ({
			todos: state.todos.map(todo =>
				todo.id === data.id
					? {
							...todo,
							title: data.title,
							description: data.description,
							completed: data.completed,
							updatedAt: new Date().toISOString(),
					  }
					: todo
			),
		})),
	toggleToDo: id =>
		set(state => ({
			todos: state.todos.map(todo => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
		})),
	clearCompleted: () =>
		set(state => ({
			todos: state.todos.filter(todo => !todo.completed),
		})),
}))


