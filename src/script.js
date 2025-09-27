// Inline helper logic to avoid loading helper modules into the popup as plain files
const currentTab = { active: true, currentWindow: true }

const getCurrentTabId = (tabs) => tabs[0].id

const isNoBGChange = () => {
	return (
		(!document.body.style.backgroundColor && document.body.style.backgroundColor !== '') ||
		document.body.style.backgroundColor === 'initial'
	)
}

document.getElementById('randomColor').addEventListener('click', () => {
	chrome.tabs.query(currentTab, (tabs) => {
		const tabId = getCurrentTabId(tabs)
		chrome.scripting.executeScript({
			target: { tabId },
			func: () => {
				document.body.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 80%)`
			},
		}, () => {
			// Optionally validate in the context of the popup (best-effort)
			// We can't directly read the page's computed style here without injecting more code
			// so just show a success toast
			console.log('Background change injected')
		})
	})
})
