const isNoBGChange =
	(!document.body.style.backgroundColor &&
		document.body.style.backgroundColor !== '') ||
	document.body.style.backgroundColor === 'initial'
