export default function TaskList() {
	const tasks = [
		{ id: 1, title: "Изучить JSX", completed: true },
		{ id: 2, title: "Разобраться с компонентами", completed: false },
		{ id: 3, title: "Освоить работу с props", completed: false },
		{ id: 4, title: "Сделать практику 21", completed: false }
	];

	return (
		<section className="task-list" aria-labelledby="tasksTitle">
			<h2 id="tasksTitle">Список задач</h2>
			<ul>
				{tasks.map(task => (
					<li key={task.id} className={task.completed ? "completed" : "pending"}>
						<span>{task.title}</span>
						<span>{task.completed ? "✅" : "✅"}</span>
					</li>
				))}
			</ul>
		</section>
	);
}