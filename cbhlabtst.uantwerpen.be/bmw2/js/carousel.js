const group_count = document.querySelector("#navigation ul").childElementCount;

let is_Focus = false;
let current_group = 0;
let current_picture = null;

const select_group = (id) => {
	current_group = id;
	current_picture = null;

	document.querySelectorAll("article").forEach((element) => {
		element.style.display = "none";
	});

	document.getElementById(`article-grp-${id}`).style.display = "block";

	document.querySelectorAll(".nav-button").forEach((element) => {
		element.classList.remove("selected");
	});

	document.getElementById(`nav-button-${id}`).classList.add("selected");
};

const go_home = () => {
	document.getElementById("navigation").style.display = "block";
	document.getElementById("index").style.display = "block";
	document.getElementById("focus").style.display = "none";
	document.getElementById("main").style.width = "1121px";

	is_Focus = false;
};

const focus = () => {
	is_Focus = true;

	document.getElementById("navigation").style.display = "none";
	document.getElementById("index").style.display = "none";
	document.getElementById("focus").style.display = "block";
	document.getElementById("main").style.width = "85%";
};

const select_picture = (id) => {
	current_picture = id;

	const picture_src_tag = document.getElementById(`image-${id}`);
	const picture_trg_tag = document.getElementById("focus-picture");
	const caption = picture_src_tag.querySelector("span.caption").innerText;
	const group_name = document.querySelector(
		".nav-button.selected .nav-name"
	).innerText;
	const group_description = document.querySelector(
		".nav-button.selected .nav-description"
	).innerText;

	document.getElementById("focus-header-picture-caption").innerText = caption;
	document.getElementById(
		"focus-header-group-description"
	).innerText = `${group_name}: ${group_description}`;

	picture_trg_tag.innerHTML = picture_src_tag.innerHTML;

	// If this is the first picture in the group, disable previous
	const sel = `#article-grp-${current_group} .picture-collection picture`;
	const sel_els = Array.from(document.querySelectorAll(sel)).map((el) => el.id);

	if (sel_els[0] == `image-${id}`) {
		document.getElementById("focus-previous").style.visibility = "hidden";
	} else {
		document.getElementById("focus-previous").style.visibility = "visible";
	}

	// If this is the last picture in the group, disable next
	if (sel_els.slice(-1) == `image-${id}`) {
		document.getElementById("focus-next").style.visibility = "hidden";
	} else {
		document.getElementById("focus-next").style.visibility = "visible";
	}

	focus();
};

const next = () => {
	const sel = `#article-grp-${current_group} .picture-collection picture`;
	const sel_els = Array.from(document.querySelectorAll(sel)).map((el) => el.id);

	// If this is the last picture in the group, disable next
	if (sel_els.slice(-1) != `image-${current_picture}`) {
		current_picture++;
		select_picture(current_picture);
	}
};

const previous = () => {
	const sel = `#article-grp-${current_group} .picture-collection picture`;
	const sel_els = Array.from(document.querySelectorAll(sel)).map((el) => el.id);

	if (sel_els[0] != `image-${current_picture}`) {
		current_picture--;
		select_picture(current_picture);
	}
};

document.addEventListener("keydown", (event) => {
	switch (event.key) {
		case "ArrowLeft":
			previous();
			break;
		case "ArrowRight":
			next();
			break;
		case ("Home", "ArrowUp"):
			if (is_Focus) {
				go_home();
			} else if (current_group > 1) {
				select_group(current_group - 1);
			}

			break;
		case "ArrowDown":
			if (current_group < group_count) {
				select_group(current_group + 1);
			}

			break;
	}
});

go_home();
select_group(1);
