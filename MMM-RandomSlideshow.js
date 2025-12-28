Module.register("MMM-RandomSlideshow", {
  defaults: {
    imageFolder: "images",
    updateInterval: 10000,
    animationSpeed: 1000
  },

  start() {
    this.images = [];
    this.queue = [];
    this.currentImage = null;
    this.loaded = false;

    this.sendSocketNotification("REQUEST_IMAGES", this.config.imageFolder);
  },
   
  getStyles() { 
	return ["MMM-RandomSlideshow.css"]; },
  
   getDom() {
    const wrapper = document.createElement("div");
    wrapper.className = "slideshow-wrapper";

    if (!this.loaded) {
      wrapper.innerHTML = "Loading images...";
      return wrapper;
    }

    const container = document.createElement("div");
    container.className = "slideshow-container";

    const img = document.createElement("img");
    img.className = "slideshow-image";
    img.src = this.currentImage;

    container.appendChild(img);
    wrapper.appendChild(container);

    return wrapper;
  },

  socketNotificationReceived(notification, payload) {
    if (notification === "IMAGES_RESULT") {
      this.images = payload;
      this.queue = this.shuffle([...this.images]);
      this.loaded = true;

      this.updateImage();
      this.updateDom();
      this.startSlideshow();
    }
  },

  startSlideshow() {
    setInterval(() => {
      this.crossfade();
    }, this.config.updateInterval);
  },

  crossfade() {
    const img = document.querySelector(".slideshow-image");
    if (!img) return;

    img.style.opacity = 0;

    setTimeout(() => {
      this.updateImage();
      img.src = this.currentImage;
      img.style.opacity = 1;
    }, this.config.animationSpeed);
  },

  updateImage() {
    if (this.queue.length === 0) {
      this.queue = this.shuffle([...this.images]);
    }
    this.currentImage = this.queue.shift();
  },

  shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
});
