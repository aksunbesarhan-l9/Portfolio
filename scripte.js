document.addEventListener('DOMContentLoaded', function() {
	const btn = document.querySelector('.menu-toggle');
	const navbar = document.querySelector('.navbar');
	if (!btn || !navbar) return;

	btn.addEventListener('click', function (e) {
		e.stopPropagation();
		navbar.classList.toggle('open');
	});

	
	document.addEventListener('click', function (e) {
		if (!navbar.contains(e.target) && navbar.classList.contains('open')) {
			navbar.classList.remove('open');
		}
	});

	window.addEventListener('resize', function () {
		if (window.innerWidth > 768 && navbar.classList.contains('open')) {
			navbar.classList.remove('open');
		}
	});
});

