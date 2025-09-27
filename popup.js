document
	.getElementById('change')
	.addEventListener('click', () => {
		chrome.tabs.query(
			{
				active: true,
				currentWindow: true,
			},
			tabs => {
				chrome.scripting.executeScript({
					target: {
						tabId: tabs[0].id,
					},
					func: () => {
						document.body.style.backgroundColor = `hsl(${
							Math.random() * 360
						}, 70%, 80%)`
					},
				})
			},
		)
	})
