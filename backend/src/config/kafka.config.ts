import { Kafka, logLevel, Producer } from "kafkajs";
import fs from "fs";
import path from "path";
import prisma from "./db.config.js";

const kafka = new Kafka({
    brokers: [process.env.KAFKA_BROKER],
    ssl: {
        ca: [fs.readFileSync(path.resolve('./ca.pem'), "utf-8")] 
    },
    sasl: {
        username: process.env.KAFKA_USERNAME,
        password: process.env.PASSWORD,
        mechanism: "plain"
    },
    logLevel: logLevel.ERROR
});

let producer: null | Producer = null;

export const createProducer = async () => {
    if(producer) return producer;

    const localProducer = kafka.producer();
    await localProducer.connect();

    producer = localProducer;
    return producer;
};

export const produceMessage = async (message: Buffer) => {
    const producer = await createProducer();
    producer.send({
        messages: [{ key: `Message - ${Date.now()}`, value: JSON.stringify(message) }],
        topic: 'MESSAGES'
    });
    return true;
};

export const startMessageConsumer = async () => {
    const consumer = kafka.consumer({ groupId: "default" });
    await consumer.connect();
    await consumer.subscribe({ topic: "MESSAGES", fromBeginning: true });
    console.log("Kafka is waiting to consume messages.");

    await consumer.run({
        autoCommit: true,
        eachMessage: async ({ message, pause }) => {
            if(!message.value) return;
            console.log("KafkaConsumer - New message received.");
            try {
                const data = JSON.parse(message.value.toString());
                await prisma.chats.create({ data: data });
            } catch (error) {
                console.log("KafkaConsumer - Something went wrong.");
                pause();
                setTimeout(() => {
                    consumer.resume([{ topic: "MESSAGES" }]);
                }, 60 * 1000);
            }
        }
    });
};

export default kafka;