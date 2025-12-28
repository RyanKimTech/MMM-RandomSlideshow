const NodeHelper = require("node_helper");
const fs = require("fs");
const path = require("path");

module.exports = NodeHelper.create({
  socketNotificationReceived(notification, payload) {
    if (notification === "REQUEST_IMAGES") {
      const folderPath = path.resolve(__dirname, "..", payload);
      console.log("Reading images from:", folderPath);

      fs.readdir(folderPath, (err, files) => {
        if (err) {
          console.error("Error reading image folder:", err);
          this.sendSocketNotification("IMAGES_RESULT", []);
          return;
        }

        const validExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
        const images = files
          .filter(file => validExtensions.includes(path.extname(file).toLowerCase()))
          .map(file => `/modules/${payload}/${file}`);

        console.log("Images found:", images);

        this.sendSocketNotification("IMAGES_RESULT", images);
      });
    }
  }
});
