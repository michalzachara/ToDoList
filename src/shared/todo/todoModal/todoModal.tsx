import { useState } from 'react'
import { useToDo } from '../../../features/todo'

export default function ToDoModal() {
	const [task, setTask] = useState<{ title: string; description: string }>({
		title: '',
		description: '',
	})
	const addToDo = useToDo(state => state.addTodo)

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (task.title.trim().length < 3) {
			return
		}
		addToDo(task)

		setTask({ title: '', description: '' })

		const modalCheckbox = document.getElementById('add-task-modal') as HTMLInputElement
		if (modalCheckbox) modalCheckbox.checked = false
	}

	return (
		<>
			<label
				htmlFor="add-task-modal"
				className="btn btn-primary btn-active hover:scale-105 transition-transform duration-200 cursor-pointer">
				Dodaj zadanie
			</label>
			<input type="checkbox" id="add-task-modal" className="modal-toggle" />
			<div className="modal">
				<div className="modal-box relative">
					<label htmlFor="add-task-modal" className="btn btn-sm btn-circle absolute right-2 top-2">
						✕
					</label>
					<h3 className="text-lg font-bold mb-4">Dodaj nowe zadanie</h3>
					<form onSubmit={handleSubmit}>
						<input
							type="text"
							placeholder="Wpisz treść zadania..."
							value={task.title}
							onChange={e => setTask({ ...task, title: e.target.value })}
							className="input input-bordered w-full mb-4"
						/>
						<input
							type="text"
							placeholder="Opisz zadanie (opcjonalnie)"
							value={task.description}
							onChange={e => setTask({ ...task, description: e.target.value })}
							className="input input-bordered w-full mb-4"
						/>
						<div className="modal-action">
							<button type="submit" className="btn btn-primary">
								Dodaj
							</button>
						</div>
					</form>
				</div>
			</div>
		</>
	)
}
