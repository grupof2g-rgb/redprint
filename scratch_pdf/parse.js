const fs = require('fs');
const pdf = require('pdf-parse');

let dataBuffer = fs.readFileSync('../gelados.pdf');

pdf(dataBuffer).then(function(data) {
    console.log(data.text);
}).catch(function(error){
    console.log("Error reading PDF:", error);
});
