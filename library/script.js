fetch('data/library.json')
.then(Response => {
	return Response.json();
})
.then(data => {
	data.forEach(item => {
		const markup = `
		<li>
		<strong>${item.name}</strong>
		<p>Author: ${item.contributors[0].name}</p>
		
		</li>`;
		document.querySelector('#library-list').insertAdjacentHTML('beforeend', markup);
	});
});