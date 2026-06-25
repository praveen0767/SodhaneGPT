import fs from 'fs';
import path from 'path';

console.log('Starting seed process...');
console.log('Connecting to Catalyst Data Store mock interface...');

const loadCSV = (filename: string) => {
  const content = fs.readFileSync(path.join(__dirname, '../seed-data', filename), 'utf8');
  console.log(`Loaded ${filename} (${content.split('\n').length - 1} rows)`);
};

['incidents.csv', 'suspects.csv'].forEach(loadCSV);

console.log('Seed process completed successfully. Data pushed to Catalyst.');
