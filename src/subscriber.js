import Redis from "ioredis";

const Subscriber = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

Subscriber.subscribe("notifications", (err) => {
  if (err) {
    console.error("Failed to subscribe: %s", err.message);
    return;
  }
});

Subscriber.on("message", (channel, message) => {
  console.log("Recieved On", channel, ":", JSON.parse(message));
  // Here you can handle the incoming message, e.g., send it to connected clients
});