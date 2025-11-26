import { useState } from "react";

export default function Counter() {
	const [count, setCount] = useState(0);
	return (
		<div className="counter">
			<h3>Счётчик: {count}</h3>
			<div style={{display:'flex',gap:8}}>
				<button onClick={() => setCount(c => c - 1)}>-1</button>
				<button onClick={() => setCount(0)}>Сброс</button>
				<button onClick={() => setCount(c => c + 1)}>+1</button>
			</div>
		</div>
	);
}