import { useState, useEffect } from "react";

export default function ContactForm() {
	const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
	const [errors, setErrors] = useState({});
	const [isFormValid, setIsFormValid] = useState(false);

	useEffect(() => {
		const newErrors = {};
		if (!formData.name.trim()) newErrors.name = "Имя обязательно";
		else if (formData.name.trim().length < 2) newErrors.name = "Минимум 2 символа";

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!formData.email) newErrors.email = "Email обязателен";
		else if (!emailRegex.test(formData.email)) newErrors.email = "Некорректный email";

		if (!formData.message.trim()) newErrors.message = "Сообщение обязательно";
		else if (formData.message.trim().length < 10) newErrors.message = "Минимум 10 символов";

		setErrors(newErrors);
		setIsFormValid(Object.keys(newErrors).length === 0);
	}, [formData]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData(prev => ({ ...prev, [name]: value }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!isFormValid) return;
		console.log("Отправка формы:", formData);
		alert("Форма успешно отправлена!");
		setFormData({ name: "", email: "", phone: "", message: "" });
	};

	return (
		<form onSubmit={handleSubmit} className="contact-form" noValidate>
			<div className="form-group">
				<label htmlFor="name">Имя *</label>
				<input id="name" name="name" value={formData.name} onChange={handleChange} />
				{errors.name && <div className="error-message">{errors.name}</div>}
			</div>

			<div className="form-group">
				<label htmlFor="email">Email *</label>
				<input id="email" name="email" type="email" value={formData.email} onChange={handleChange} />
				{errors.email && <div className="error-message">{errors.email}</div>}
			</div>

			<div className="form-group">
				<label htmlFor="phone">Телефон</label>
				<input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} />
			</div>

			<div className="form-group">
				<label htmlFor="message">Сообщение *</label>
				<textarea id="message" name="message" rows="4" value={formData.message} onChange={handleChange}></textarea>
				{errors.message && <div className="error-message">{errors.message}</div>}
			</div>

			<button type="submit" disabled={!isFormValid}>{isFormValid ? "Отправить" : "Заполните форму"}</button>
		</form>
	);
}