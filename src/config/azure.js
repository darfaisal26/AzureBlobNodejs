const {
  ContainerClient,
  StorageSharedKeyCredential,
  generateBlobSASQueryParameters,
  ContainerSASPermissions,
} = require("@azure/storage-blob");

const accountName = process.env.AZURE_STORAGE_ACCOUNT_NAME;
const accountKey = process.env.AZURE_STORAGE_ACCOUNT_KEY;
const containerName = process.env.AZURE_CONTAINER_NAME;

console.log(accountName, containerName);
function generateContainerSasUrl(expiryMinutes = 60) {
  const sharedKeyCredential = new StorageSharedKeyCredential(
    accountName,
    accountKey
  );

  const startsOn = new Date();
  const expiresOn = new Date(new Date().valueOf() + expiryMinutes * 60 * 1000);

  const sasOptions = {
    containerName,
    permissions: ContainerSASPermissions.parse("racwdl"),
    startsOn,
    expiresOn,
  };

  const sasToken = generateBlobSASQueryParameters(
    sasOptions,
    sharedKeyCredential
  ).toString();

  return `https://${accountName}.blob.core.windows.net/${containerName}?${sasToken}`;
}

function getContainerClient() {
  const sasUrl = generateContainerSasUrl(30);
  console.log(sasUrl, "sssss");
  return new ContainerClient(sasUrl);
}

module.exports = { getContainerClient };
