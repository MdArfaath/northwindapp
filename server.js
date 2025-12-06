const express = require("express");
const { getDestination } = require("@sap-cloud-sdk/connectivity");
const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");

const app = express();

// Serve UI files from /public folder
app.use(express.static("public"));

app.get("/products", async (req, res) => {
  try {
    // Must match destination name EXACTLY as in BTP Cockpit
    const destination = await getDestination({ destinationName: "Northwind" });

    const response = await executeHttpRequest(destination, {
      method: "GET",
      url: "/Products"
    });

    res.json(response.data.value);

  } catch (err) {
    console.error("=== FULL ERROR DETAILS ===");
    console.error(err);

    // Return full details so frontend shows the real issue
    res.status(500).send(JSON.stringify({
      message: "Destination call failed",
      error: err.message,
      details: err
    }));
  }
});

app.listen(process.env.PORT || 8080, () => {
  console.log("Server running on port " + (process.env.PORT || 8080));
});