const { getContainerClient } = require("../config/azure");

class BlobService {
  static async listBlobs() {
    const containerClient = getContainerClient();
    let blobs = [];
    for await (const blob of containerClient.listBlobsFlat()) {
      blobs.push(blob.name);
    }
    return blobs;
  }

  static async uploadBlob(localFilePath, blobName) {
    const containerClient = getContainerClient();
    const blobClient = containerClient.getBlockBlobClient(blobName);
    await blobClient.uploadFile(localFilePath);
    return blobName;
  }
  static async downloadBlob(blobName) {
    try {
      const containerClient = getContainerClient();
      const blobClient = containerClient.getBlobClient(blobName);
      const downloadResponse = await blobClient.download();
      return downloadResponse;
    } catch (err) {
      throw new Error(`Download failed: ${err.message}`);
    }
  }

  static async deleteBlob(blobName) {
    const containerClient = getContainerClient();
    const blobClient = containerClient.getBlockBlobClient(blobName);
    await blobClient.delete();
    return blobName;
  }
}

module.exports = BlobService;
