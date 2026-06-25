module.exports = (stratusDetails, context) => {
  console.log("Stratus upload event triggered.");
  // Parse CSV/Excel and insert into Incident datastore
  console.log("Successfully processed uploaded file.");
  context.closeWithSuccess();
};
