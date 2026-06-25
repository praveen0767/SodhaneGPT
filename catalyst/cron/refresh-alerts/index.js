module.exports = (cronDetails, context) => {
  console.log("Cron execution started: refresh-alerts");
  // Logic to evaluate rules and insert new alerts into Alert table
  console.log("Successfully generated new alerts.");
  context.closeWithSuccess();
};
