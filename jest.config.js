module.exports = {
  testEnvironment: 'node',       // Run tests in Node environment
  testPathIgnorePatterns: [
    "/node_modules/",            // Ignore node_modules
    "../client/"                 // Ignore frontend React folder
  ],
};
