import { AddToDoForm } from '../features/todo/addToDo'
import ListToDo from '../features/todo/listToDo/ListToDo'
import { Header } from '../widgets/Header'

function App() {
	return (
		<>
			<Header />
			<main className="flex flex-col items-center mt-10 w-max-[1000px]">
				<AddToDoForm />
				<ListToDo />
			</main>
		</>
	)
}

export default App
