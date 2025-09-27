document
	.getElementById('randomColor')
	.addEventListener('click', () => {
		init(changeRandomColor)
	})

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
