import { useState, useEffect } from "react";

export default function WindowSizeTracker() {
	const [windowSize, setWindowSize] = useState({
		width: typeof window !== "undefined" ? window.innerWidth : 0,
		height: typeof window !== "undefined" ? window.innerHeight : 0
	});

	useEffect(() => {
		const handleResize = () => {
			setWindowSize({ width: window.innerWidth, height: window.innerHeight });
		};
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	const getScreenType = () => {
		if (windowSize.width < 768) return "мобильный";
		if (windowSize.width < 1024) return "планшет";
		return "десктоп";
	};

	return (
		<div className="window-tracker">
			<p>Ширина: <strong>{windowSize.width}px</strong></p>
			<p>Высота: <strong>{windowSize.height}px</strong></p>
			<p>Тип экрана: <strong>{getScreenType()}</strong></p>
		</div>
	);
}