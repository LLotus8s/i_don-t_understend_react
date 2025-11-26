export default function Greeting() {
	const userName = "Ильяс";
	const currentHour = new Date().getHours();
	let timeOfDay = currentHour < 12 ? "Доброе утро" : currentHour < 18 ? "Добрый день" : "Добрый вечер";

	return (
		<section className="hero section">
			<h1 className="hero__title">{timeOfDay}, {userName}!</h1>
			<p>Студент группы ЭФБО 14 24 — фронтенд-разработка, практики 1–21.</p>
		</section>
	);
}