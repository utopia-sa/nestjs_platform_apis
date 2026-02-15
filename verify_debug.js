
const io = require('socket.io-client');
const socket = io('http://localhost:3000');

let step = 0;

console.log('Connecting to WebSocket server...');

socket.on('connect', () => {
    console.log('Connected to WebSocket server');
    console.log('Step 1: Asking "اي المعاهد الموجوده ؟"');
    socket.emit('chat', 'اي المعاهد الموجوده ؟');
});

socket.on('chatResponse', (response) => {
    console.log(`\n--- STEP ${step + 1} RESPONSE ---`);
    console.log(response);
    console.log('---------------------------\n');

    if (step === 0) {
        step = 1;
        console.log('Step 2: Asking "اي الفروع بتاعته ؟"');
        setTimeout(() => {
            socket.emit('chat', 'اي الفروع بتاعته ؟');
        }, 3000);
    } else if (step === 1) {
        step = 2;
        console.log('Step 3: Asking "طيب اي الكورسات بتاعته ؟"');
        setTimeout(() => {
            socket.emit('chat', 'طيب اي الكورسات بتاعته ؟');
        }, 3000);
    } else {
        console.log('Scenario completed.');
        process.exit(0);
    }
});

socket.on('chatError', (error) => {
    console.error('Chat Error:', error);
    process.exit(1);
});

socket.on('disconnect', () => {
    console.log('Disconnected');
});

setTimeout(() => {
    console.log('Timeout reached.');
    process.exit(0);
}, 30000);
