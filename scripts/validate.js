'use strict';

const fs = require('node:fs');

const shifts = JSON.parse(fs.readFileSync('site/shifts.json', 'utf8'));
const errors = [];
const ids = new Set();

shifts.forEach((shift, index) => {
  const where = `shift ${index + 1} (${shift.id || 'no id'})`;
  if (!shift.id || ids.has(shift.id)) {
    errors.push(`${where}: id is missing or duplicated`);
  }
  ids.add(shift.id);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(shift.date || '')) {
    errors.push(`${where}: date must be YYYY-MM-DD`);
  }
  if (!Number.isInteger(shift.capacity) || shift.capacity < 1) {
    errors.push(`${where}: capacity must be a whole number of at least 1`);
  }
  if (!shift.location) {
    errors.push(`${where}: location is required`);
  }
});

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`OK: ${shifts.length} shifts validated`);
