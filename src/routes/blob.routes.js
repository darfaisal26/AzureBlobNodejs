const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({ dest: "../uploads" });
const blobController = require("../controllers/blob.controller");

router.get("/", blobController.listBlobs);
router.post("/upload", upload.single("file"), blobController.uploadBlob);
router.get("/download/:blobName", blobController.downloadBlob);
router.delete("/:blobName", blobController.deleteBlob);

module.exports = router;
