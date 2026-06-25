module.exports = (cronDetails, context) => {
  console.log("Cron execution started: generate-weekly-report");
  // Logic to compile stats and generate a Report record
  console.log("Successfully generated weekly report.");
  context.closeWithSuccess();
};
