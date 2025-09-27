export function isNoBGChange() {
	return (
		(!document.body.style.backgroundColor && document.body.style.backgroundColor !== '') ||
		document.body.style.backgroundColor === 'initial'
	)
}