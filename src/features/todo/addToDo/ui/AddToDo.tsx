import ToDoModal from "../../../../shared/todo/todoModal/todoModal";

export default function AddToDoForm() {
	return (
		<>
			<div className="flex justify-between items-center w-[80%] sm:w-[70%] md:w-[60%] lg:w-[50%]">
        <h2 className="text-xl">Dodaj nowe:</h2>
        <ToDoModal />
      </div>
		</>
	)
}


