export default function UserCard({ name = "Студент", role = "Студент" }) {
	return (
		<aside className="user-card card" aria-labelledby="userName">
			<div className="avatar-section" style={{display:'inline-block',marginRight:12}}>
				<img src="https://via.placeholder.com/80" alt={`Аватар ${name}`} width="80" height="80" style={{borderRadius: '50%'}} />
			</div>
			<div className="user-info" style={{display:'inline-block',verticalAlign:'top'}}>
				<h3 id="userName" style={{margin:'0 0 6px 0'}}>{name}</h3>
				<p style={{margin:0}}>{role}</p>
			</div>
		</aside>
	);
}