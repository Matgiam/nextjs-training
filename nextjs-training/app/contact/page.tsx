export default async function Contact() {
	const response = await fetch("https://jsonplaceholder.typicode.com/posts");
	const data = await response.json();
	console.log(data);
	return (
		<div>
			<h1>Contact</h1>
		</div>
	);
}
