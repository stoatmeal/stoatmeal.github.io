/* Responsive design */

const HEADING = document.getElementsByTagName("h1")[0];
const ASIDE = document.getElementsByTagName("aside")[0];
const FOOTER = document.getElementsByTagName("footer")[0];
const BEHIND = document.getElementById("headingBehind");
const MEDIAQUERY1 = window.matchMedia("(width <=  max(1600px, 100rem))");
const MEDIAQUERY2 = window.matchMedia("(width <=  max(1200px, 75rem))");
const MEDIAQUERY3 = window.matchMedia("(width <=  max(800px, 50rem))");
const MEDIAQUERY4 = window.matchMedia("(width <=  max(400px, 25rem))");

function viewportCheck() {
	BEHIND.style.width = HEADING.getBoundingClientRect().width + 80 + "px";
	if (MEDIAQUERY2.matches) {
		ASIDE.style.width = HEADING.getBoundingClientRect().width - 94 + "px";
		FOOTER.style.width = HEADING.getBoundingClientRect().width - 94 + "px";
	} else {
		ASIDE.style.width = HEADING.getBoundingClientRect().width - 156 + "px";
		FOOTER.style.width = HEADING.getBoundingClientRect().width - 156 + "px";
	}
	document.querySelector("iframe").style.height =
		"calc(" +
		(document.querySelector("iframe").contentDocument.body.scrollHeight + 80) /
			window.innerWidth +
		"px * (100vw / 1px))";
}

viewportCheck();
MEDIAQUERY1.addEventListener("change", viewportCheck);
MEDIAQUERY2.addEventListener("change", viewportCheck);
MEDIAQUERY3.addEventListener("change", viewportCheck);
MEDIAQUERY4.addEventListener("change", viewportCheck);

/* Pop out menu */

const XBUTTON = document.querySelector("main > div + div h3:first-of-type");
let selected;
function closeOut() {
	for (let page of document.querySelectorAll("main > div")) {
		page.classList.toggle("active");
	}
	if (document.querySelectorAll("main > div")[0].classList.contains("active")) {
		let rotBase = Math.random() * 2.25 + 0.75;
		if (Math.random() < 0.5 || MEDIAQUERY3.matches) {
			rotBase = rotBase * -1;
		}
		let rotTurn = Math.random() * 15 + 15 + rotBase;

		document.documentElement.style.setProperty("--rot-base", rotBase + "deg");
		document.documentElement.style.setProperty("--rot-turn", rotTurn + "deg");
		document.documentElement.style.setProperty(
			"--rot-margin",
			rotBase * -5 + "px",
		);
		XBUTTON.tabIndex = -1;
		document.querySelector("iframe").tabIndex = -1;
		for (let a of document
			.querySelector("iframe")
			.contentDocument.querySelectorAll("a")) {
			a.tabIndex = -1;
		}
		for (let game of document.querySelectorAll("#games > div")) {
			game.tabIndex = 0;
		}
		for (let char of document.querySelectorAll("#characters figure")) {
			char.tabIndex = 0;
		}
	} else {
		XBUTTON.tabIndex = 0;
		document.querySelector("iframe").tabIndex = 0;
		for (let a of document
			.querySelector("iframe")
			.contentDocument.querySelectorAll("a")) {
			a.tabIndex = 0;
		}
		setTimeout(function () {
			document.querySelector("iframe").style.height =
				"calc(" +
				(document.querySelector("iframe").contentDocument.body.scrollHeight +
					80) /
					window.innerWidth +
				"px * (100vw / 1px))";
		}, 300);
		document.querySelector("main > div + div").scrollTop = 0;
		for (let game of document.querySelectorAll("#games > div")) {
			game.tabIndex = -1;
		}
		for (let char of document.querySelectorAll("#characters figure")) {
			char.tabIndex = -1;
		}
	}
}
XBUTTON.addEventListener("click", closeOut);
XBUTTON.addEventListener("keydown", function (e) {
	if (XBUTTON == document.activeElement && e.key === "Enter") {
		closeOut();
		if (selected) {
			selected.focus();
		}
	}
});
for (let nav of document.querySelectorAll("nav li")) {
	nav.addEventListener("keydown", function (e) {
		if (
			nav == document.activeElement &&
			e.key === "Enter" &&
			document.querySelectorAll("main > div")[1].classList.contains("active")
		) {
			closeOut();
		}
	});
	nav.addEventListener("click", function () {
		if (
			document.querySelectorAll("main > div")[1].classList.contains("active")
		) {
			closeOut();
		}
	});
}
for (let game of document.querySelectorAll("#games > div")) {
	game.addEventListener("keydown", function (e) {
		if (
			game == document.activeElement &&
			e.key === "Enter" &&
			document.querySelectorAll("main > div")[0].classList.contains("active")
		) {
			if (!document.querySelector("iframe").src.includes(game.id)) {
				document.querySelector("iframe").src =
					"pages/" + game.id + "/" + game.id + ".html";
				document.querySelector("iframe").title =
					"Page detailing work on " + game.querySelector("h4").textContent;
				setTimeout(closeOut(), 300);
			} else {
				closeOut();
			}
			selected = game;
		}
	});
	game.addEventListener("click", function () {
		if (
			document.querySelectorAll("main > div")[0].classList.contains("active")
		) {
			if (!document.querySelector("iframe").src.includes(game.id)) {
				document.querySelector("iframe").src =
					"pages/" + game.id + "/" + game.id + ".html";
				document.querySelector("iframe").title =
					"Page detailing work on " + game.querySelector("h4").textContent;
				setTimeout(closeOut(), 300);
			} else {
				closeOut();
			}
		}
	});
}
for (let char of document.querySelectorAll("#characters figure")) {
	char.addEventListener("keydown", function (e) {
		if (
			char == document.activeElement &&
			e.key === "Enter" &&
			document.querySelectorAll("main > div")[0].classList.contains("active")
		) {
			if (!document.querySelector("iframe").src.includes(char.id)) {
				document.querySelector("iframe").src =
					"pages/" + char.id + "/" + char.id + ".html";
				document.querySelector("iframe").title =
					"Gallery containing images of " + char.id;
				setTimeout(closeOut(), 300);
			} else {
				closeOut();
			}
			selected = char;
		}
	});
	char.addEventListener("click", function () {
		if (
			document.querySelectorAll("main > div")[0].classList.contains("active")
		) {
			if (!document.querySelector("iframe").src.includes(char.id)) {
				document.querySelector("iframe").src =
					"pages/" + char.id + "/" + char.id + ".html";
				document.querySelector("iframe").title =
					"A gallery containing images of" + char.id;
				setTimeout(closeOut(), 300);
			} else {
				closeOut();
			}
		}
	});
}
