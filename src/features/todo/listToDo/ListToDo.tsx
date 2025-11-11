import { useToDo } from '../../../features/todo'
import ItemToDo from '../ItemToDo/ui/ItemToDo'

export default function ListToDo() {
	const todos = useToDo(state => state.todos)
	const toggleToDo = useToDo(state => state.toggleToDo)
	const removeToDo = useToDo(state => state.removeToDo)
	// const clearCompleted = useToDo(state => state.clearCompleted)

	if (todos.length === 0) {
		return <div className="text-gray-400 p-4">Brak zadań do wyświetlenia.</div>
	}

	return (
		<div className="flex flex-col items-center mt-10 w-full">
			{todos.map(todo => (
				<ItemToDo key={todo.id} todo={todo} toggleToDo={toggleToDo} removeToDo={removeToDo} />
			))}
		</div>
	)
}
