const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const blobController = require("../controllers/blob.controller");

// list
router.get("/", blobController.listBlobs);
router.get("/sas", blobController.getSasForBlob);

// upload
router.post("/upload", upload.single("file"), blobController.uploadBlob);

// download
router.get("/download/:blobName", blobController.downloadBlob);

// delete
router.delete("/:blobName", blobController.deleteBlob);

module.exports = router;
