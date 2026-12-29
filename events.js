const EventEmitter = require("events");

const emitter = new EventEmitter();

// Listen
emitter.on("eventName", (data) => {
    console.log(`${data}, logged In`);
});

// Trigger
emitter.emit("eventName", "Saquib");