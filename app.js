require("dotenv").config();
const express = require("express");
const app = express();
const blobRoutes = require("./src/routes/blob.routes");

app.use(express.json());
app.use("/api/blobs", blobRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
