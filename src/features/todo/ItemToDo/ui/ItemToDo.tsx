import type { ToDo } from '../../../../entities/todo'

type Props = {
	todo: ToDo
	toggleToDo: (id: number) => void
	removeToDo: (id: number) => void
}

export default function ItemToDo({ todo, toggleToDo, removeToDo }: Props) {
	return (
		<div className="flex w-[80%] md:w-[60%] lg:w-[50%] items-center justify-between p-4 border rounded-md shadow-sm">
			<div className="flex items-center gap-4">
				<input
					type="checkbox"
					checked={todo.completed}
					onChange={() => toggleToDo(todo.id)}
					className="checkbox w-6 h-6"
				/>
				<div>
					<div className={todo.completed ? 'line-through text-gray-500 text-lg' : 'text-lg'}>{todo.title}</div>
					{todo.description && <div className="text-sm md:text-base text-gray-400">{todo.description}</div>}
					<div className="text-xs text-gray-300">{new Date(todo.createdAt).toLocaleString()}</div>
				</div>
			</div>
			<button className="btn btn-sm btn-error" onClick={() => removeToDo(todo.id)}>
				✕
			</button>
		</div>
	)
}
