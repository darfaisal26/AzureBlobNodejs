const blobService = require("../services/blob.services");

exports.listBlobs = async (req, res) => {
  try {
    const blobs = await blobService.listBlobs();
    const files = blobs.map((blob) => ({
      name: blob,
      url: `${process.env.AZURE_BLOB_URL}/${encodeURIComponent(blob)}`,
    }));
    res.status(200).json({ files, message: "Fetched successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.uploadBlob = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const filePath = req.file.path;
    const blobName = req.file.originalname;

    const result = await blobService.uploadBlob(filePath, blobName);
    const blobUrl = `${process.env.AZURE_BLOB_URL}/${blobName}`;
    console.log(result, "result");

    res
      .status(201)
      .json({ file: result, url: blobUrl, message: "Uploaded successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.downloadBlob = async (req, res) => {
  try {
    const { blobName } = req.params;

    const downloadResponse = await blobService.downloadBlob(blobName);

    res.setHeader("Content-Disposition", `attachment; filename="${blobName}"`);
    res.setHeader(
      "Content-Type",
      downloadResponse.contentType || "application/octet-stream"
    );
    res.setHeader("Content-Length", downloadResponse.contentLength);

    downloadResponse.readableStreamBody.pipe(res);
  } catch (error) {
    console.error("Download error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

exports.deleteBlob = async (req, res) => {
  try {
    const { blobName } = req.params;
    const result = await blobService.deleteBlob(blobName);
    res.status(200).json({ result, message: "File Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
