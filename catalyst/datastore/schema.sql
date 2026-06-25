-- Catalyst Data Store Schema Draft - Phase 2

CREATE TABLE District (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255),
  region VARCHAR(255),
  population INT
);

CREATE TABLE PoliceStation (
  id VARCHAR(255) PRIMARY KEY,
  districtId VARCHAR(255),
  name VARCHAR(255),
  contactNumber VARCHAR(20)
);

CREATE TABLE CrimeType (
  id VARCHAR(255) PRIMARY KEY,
  category VARCHAR(255),
  severityLevel INT
);

CREATE TABLE ModusOperandi (
  id VARCHAR(255) PRIMARY KEY,
  description TEXT,
  category VARCHAR(255)
);

CREATE TABLE Location (
  id VARCHAR(255) PRIMARY KEY,
  address TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  type VARCHAR(255)
);

CREATE TABLE Incident (
  id VARCHAR(255) PRIMARY KEY,
  title VARCHAR(255),
  description TEXT,
  date DATE,
  timeOfDay TIME,
  crimeTypeId VARCHAR(255),
  districtId VARCHAR(255),
  policeStationId VARCHAR(255),
  locationId VARCHAR(255),
  modusOperandiId VARCHAR(255),
  status VARCHAR(50),
  createdAt TIMESTAMP
);

CREATE TABLE Suspect (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255),
  age INT,
  gender VARCHAR(10),
  contactNumber VARCHAR(20),
  address TEXT,
  riskScore DECIMAL(5,2),
  knownAliases TEXT
);

CREATE TABLE Victim (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255),
  age INT,
  gender VARCHAR(10),
  contactNumber VARCHAR(20),
  address TEXT
);

CREATE TABLE Vehicle (
  id VARCHAR(255) PRIMARY KEY,
  licensePlate VARCHAR(50),
  make VARCHAR(100),
  model VARCHAR(100),
  color VARCHAR(50),
  ownerId VARCHAR(255)
);

CREATE TABLE Phone (
  id VARCHAR(255) PRIMARY KEY,
  phoneNumber VARCHAR(20),
  imei VARCHAR(50),
  provider VARCHAR(100),
  ownerId VARCHAR(255)
);

CREATE TABLE CrimePattern (
  id VARCHAR(255) PRIMARY KEY,
  patternName VARCHAR(255),
  description TEXT,
  associatedCrimeTypeId VARCHAR(255),
  detectedAt TIMESTAMP
);

CREATE TABLE SocioEconomicProfile (
  id VARCHAR(255) PRIMARY KEY,
  districtId VARCHAR(255),
  unemploymentRate DECIMAL(5,2),
  averageIncome DECIMAL(10,2),
  educationIndex DECIMAL(5,2),
  updatedAt TIMESTAMP
);

CREATE TABLE Alert (
  id VARCHAR(255) PRIMARY KEY,
  title VARCHAR(255),
  description TEXT,
  severity VARCHAR(50),
  districtId VARCHAR(255),
  incidentId VARCHAR(255),
  isResolved BOOLEAN,
  createdAt TIMESTAMP
);

CREATE TABLE RiskScore (
  id VARCHAR(255) PRIMARY KEY,
  entityType VARCHAR(50), -- 'District', 'Suspect', etc.
  entityId VARCHAR(255),
  score DECIMAL(5,2),
  factors TEXT, -- JSON array of factors
  computedAt TIMESTAMP
);

CREATE TABLE GraphEdge (
  id VARCHAR(255) PRIMARY KEY,
  sourceEntityId VARCHAR(255),
  targetEntityId VARCHAR(255),
  relationType VARCHAR(255),
  weight DECIMAL(5,2),
  createdAt TIMESTAMP
);

CREATE TABLE Report (
  id VARCHAR(255) PRIMARY KEY,
  title VARCHAR(255),
  reportType VARCHAR(100),
  content TEXT, -- JSON content
  generatedBy VARCHAR(255),
  createdAt TIMESTAMP
);
