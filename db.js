const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
let db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

function saveDb() {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

module.exports = { db, saveDb };
