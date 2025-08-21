const {
  BlockBlobClient,
  ContainerClient,
  StorageSharedKeyCredential,
  generateBlobSASQueryParameters,
  ContainerSASPermissions,
} = require("@azure/storage-blob");
const { getContainerClient } = require("../config/azure");

// Extract parts of SAS for direct BlockBlobClient usage
const sasUrl = process.env.AZURE_STORAGE_SAS_URL;
const containerUrl = sasUrl.split("?")[0];
const sasToken = sasUrl.split("?")[1];
const containerClient = new ContainerClient(`${containerUrl}?${sasToken}`);

const accountName = process.env.AZURE_STORAGE_ACCOUNT_NAME;
const accountKey = process.env.AZURE_STORAGE_ACCOUNT_KEY;
const containerName = process.env.AZURE_CONTAINER_NAME;

class BlobService {
  static async listBlobs() {
    const containerClient = getContainerClient();
    console.log(containerClient.containerName, "in getttt");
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

  static async generateSasUrl(blobName, expiryMinutes = 60) {
    try {
      if (!accountName || !accountKey) {
        throw new Error("Account name or key not set in environment");
      }

      const sharedKeyCredential = new StorageSharedKeyCredential(
        accountName,
        accountKey
      );

      const startsOn = new Date();
      const expiresOn = new Date(
        new Date().valueOf() + expiryMinutes * 60 * 1000
      );

      const sasOptions = {
        containerName,
        blobName,
        permissions: ContainerSASPermissions.parse("rwl"), // read, write, list
        startsOn,
        expiresOn,
      };

      const sasToken = generateBlobSASQueryParameters(
        sasOptions,
        sharedKeyCredential
      ).toString();

      return `https://${accountName}.blob.core.windows.net/${containerName}/${blobName}?${sasToken}`;
    } catch (err) {
      throw new Error(`SAS generation failed: ${err.message}`);
    }
  }
}

module.exports = BlobService;
