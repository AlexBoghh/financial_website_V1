////////////////////////////////////////////
// Made by Voicu Apostol — www.cerpow.com //
////////////////////////////////////////////

// Constants
const totalFrames = 260;
const fps = 100;

// DOM Elements
const widget = document.getElementById("widget");
const description = document.querySelector(".description");
const coin = document.getElementById("coin");
const ctx = coin.getContext("2d");
const loader = document.querySelector(".loader");
const header = document.querySelector("header");
const title = document.querySelector(".title");

//Check if mobile device
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
	navigator.userAgent
);

// Animation State
let images = [];
let currentFrame = 0;
let newFrame = 0;
let startTime = Date.now();
let now, elapsed;
let interval = null;

// GSAP Configuration
gsap.config({ trialWarn: false });

// Preload Images on Load
window.onload = () => {
	preloadImages(() => {
		loader.classList.add("hide");
		setTimeout(() => {
			animate();
			widget.classList.add("fadeIn");
			header.classList.add("fadeIn");
			description.classList.add("fadeIn");
			title.classList.add("fadeIn");
		}, 350);
	});
};

// Preload Images Function
function preloadImages(cb) {
	for (let i = 0; i < totalFrames + 1; i++) {
		images[i] = new Image();
		images[i].src = `https://www.cerpow.com/coin/${i
			.toString()
			.padStart(4, "0")}.png`;
		if (i === totalFrames) images[i].onload = () => cb();
	}
}

// Animation Loop
function animate() {
	requestAnimationFrame(animate);
	now = Date.now();
	elapsed = now - startTime;

	// Limit fps
	if (elapsed > 1000 / fps) {
		startTime = now - (elapsed % 1000) / fps;

		// Draw image and start stats
		if (currentFrame !== newFrame) {
			ctx.clearRect(0, 0, coin.width, coin.height);
			ctx.drawImage(
				images[currentFrame],
				coin.width * 0.5 - 210,
				0,
				coin.width - 200,
				coin.height - 200
			);
			newFrame = currentFrame;
		}
	}
}

// Reset Frame within Bounds
function resetWithinBounds(frame) {
	const value = frame % totalFrames;
	return value < 0 ? Math.floor(totalFrames + value) : Math.floor(value);
}

// Create GSAP Draggable
let isDragActive = false;
let startDragFrame = 0;
const draggable = Draggable.create(widget, {
	type: "x",
	inertia: true,
	allowContextMenu: true,
	minimumMovement: 0,
	allowNativeTouchScrolling: "y",
	throwResistance: isMobile ? 1800 : 2200,
	dragResistance: isMobile ? 0.42 : 0.6,
	minDuration: 0.3,
	maxDuration: 1.5,
	onPress: function () {
		if (isDragActive) return;
		isDragActive = true;
		clearInterval(interval);
		startDragFrame = currentFrame;
	},
	onDrag: function () {
		currentFrame = resetWithinBounds(startDragFrame + this.x);
	},
	onThrowUpdate: function () {
		currentFrame = resetWithinBounds(startDragFrame + this.x);
	},
	onThrowComplete: function () {
		setTimeout(autoPlay, 50);
	},
	onRelease: function () {
		if (draggable[0].isThrowing) return;
		autoPlay();
	}
});

// Start Auto Rotate
function autoPlay() {
	isDragActive = false;
	startDragFrame = 0;
	draggable[0].kill();
	TweenMax.set(widget, { x: 0 });
	draggable[0].enable();
	clearInterval(interval);

	interval = setInterval(() => {
		currentFrame = resetWithinBounds(currentFrame + 1);
	}, 20);
}
autoPlay();

////////////////////////////////////////////
// Made by Voicu Apostol — www.cerpow.com //
////////////////////////////////////////////
