document
	.getElementById('randomColor')
	.addEventListener('click', () => {
		init(changeRandomColor)
	})

const currentTab = {
	active: true,
	currentWindow: true,
}

const getCurrentTabId = tabs => {
	return tabs[0].id
}

const isNoBGChange =
	(!document.body.style.backgroundColor &&
		document.body.style.backgroundColor !== '') ||
	document.body.style.backgroundColor === 'initial'

function init(cb) {
	chrome.tabs.query(currentTab, tabs => {
		chrome.scripting.executeScript({
			target: {
				tabId: getCurrentTabId(tabs),
			},
			func: cb,
		})
	})
}

const changeRandomColor = () => {
	document.body.style.backgroundColor = `hsl(${
		Math.random() * 360
	}, 70%, 80%)`
	if (isNoBGChange) {
		alert('Failed to change background color')
	}
}
