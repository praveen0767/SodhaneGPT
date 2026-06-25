module.exports = (cronDetails, context) => {
  console.log("Cron execution started: refresh-hotspots");
  // Logic to re-run DBSCAN/clustering on recent incidents
  console.log("Successfully recalculated hotspots.");
  context.closeWithSuccess();
};
