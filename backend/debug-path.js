const path = require('path');
const fs = require('fs');

const buildPath = path.join(__dirname, '../build/index.html');
console.log('Resolved Path:', buildPath);

if (fs.existsSync(buildPath)) {
    console.log('File exists!');
} else {
    console.log('File NOT found!');
}
