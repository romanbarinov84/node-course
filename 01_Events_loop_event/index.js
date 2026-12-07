const fs = require('fs');
const dns = require('dns');

function timeStamp() {
    return performance.now().toFixed(2);
}

console.log('Program start', timeStamp());

//timeouts

setTimeout(() => {
    console.log('timeout 1', timeStamp());
}, 0);
setTimeout(() => {
    process.nextTick(() => console.log('nextTick 2'));
    console.log('timeout 2', timeStamp());
}, 10);

//close events

fs.writeFile('./text.txt', 'Hello Node.js', 'utf-8', () => {
    console.log('File has been written!', timeStamp());
});

//Promises
Promise.resolve().then(() => console.log('Promise 1', timeStamp()));

//NextTick 
process.nextTick(() => console.log('NextTick 1', timeStamp()));


//setImmediate 
setImmediate(() => console.log('Immediate 1', timeStamp()));


//DNS input/output  events

dns.lookup('google.com', (err, address, family) => {
    console.log('DNS 1', address, timeStamp());
});

console.log('Program end', timeStamp());
