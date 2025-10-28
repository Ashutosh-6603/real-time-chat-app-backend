import amqp from "amqplib";
import dotenv from "dotenv";

dotenv.config();

async function sendTestMessage() {
  try {
    const connection = await amqp.connect({
      protocol: "amqp",
      hostname: process.env.RABBITMQ_HOST,
      port: 5672,
      username: process.env.RABBITMQ_USERNAME,
      password: process.env.RABBITMQ_PASSWORD,
    });

    const channel = await connection.createChannel();

    const queueName = "send-otp";

    await channel.assertQueue(queueName, { durable: true });

    const message = {
      to: "test@example.com", // Replace with a real email for testing
      subject: "Test OTP",
      body: "This is a test OTP email.",
    };

    channel.sendToQueue(queueName, Buffer.from(JSON.stringify(message)), {
      persistent: true,
    });

    console.log("Test message sent to queue");

    await channel.close();
    await connection.close();
  } catch (error) {
    console.log("Failed to send test message:", error);
  }
}

sendTestMessage();
