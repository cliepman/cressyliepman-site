(() => {
	const header = document.querySelector('header.wp-block-template-part');

	if (!header) {
		return;
	}

	const updateHeaderState = () => {
		header.classList.toggle('is-scrolled', window.scrollY > 40);
	};

	updateHeaderState();
	window.addEventListener('scroll', updateHeaderState, { passive: true });

	document.addEventListener('click', (event) => {
		if (!(event.target instanceof Element)) {
			return;
		}

		const link = event.target.closest('.wp-block-navigation__responsive-container.is-menu-open a[href*="#"]');

		if (!link) {
			return;
		}

		const panel = link.closest('.wp-block-navigation__responsive-container');
		panel?.querySelector('.wp-block-navigation__responsive-container-close')?.click();
	});
})();
