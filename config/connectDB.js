import mongoose from "mongoose";
import dns from "node:dns";

const DEFAULT_DNS_SERVERS = ["8.8.8.8", "1.1.1.1"];

function configureDns() {
  const dnsServers = process.env.DNS_SERVERS
    ? process.env.DNS_SERVERS.split(",")
        .map((server) => server.trim())
        .filter(Boolean)
    : DEFAULT_DNS_SERVERS;

  dns.setServers(dnsServers);
  dns.setDefaultResultOrder("ipv4first");
}

async function connectDB() {
  try {
    configureDns();
    const connect = await mongoose.connect(process.env.MONGO_URI);

    console.log("DB connected");
    return connect;
  } catch (error) {
    console.error("DB connection failed:", error);
    throw error;
  }
}

export default connectDB;
