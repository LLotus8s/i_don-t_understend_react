import { useState } from "react";

export default function RegistrationForm() {
	const [formData, setFormData] = useState({ name: "", email: "", password: "" });

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData(prev => ({ ...prev, [name]: value }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		alert(`Регистрация: ${formData.name} (${formData.email})`);
		setFormData({ name: "", email: "", password: "" });
	};

	return (
		<form onSubmit={handleSubmit} className="registration-form">
			<div className="form-group">
				<label>Имя</label>
				<input name="name" value={formData.name} onChange={handleChange} required />
			</div>
			<div className="form-group">
				<label>Email</label>
				<input name="email" type="email" value={formData.email} onChange={handleChange} required />
			</div>
			<div className="form-group">
				<label>Пароль</label>
				<input name="password" type="password" value={formData.password} onChange={handleChange} required />
			</div>
			<button type="submit">Зарегистрироваться</button>
		</form>
	);
}