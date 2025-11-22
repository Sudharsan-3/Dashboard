// server.js
import cluster from "cluster";
import os from "os";
import app from "./app.js";

const port = process.env.PORT || 3000;

if (cluster.isPrimary) {
  const cpuCount = os.cpus().length;

  console.log(`🧠 Master process ${process.pid} running`);
  console.log(`🚀 Starting ${cpuCount} workers...\n`);

  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    console.log(`❌ Worker ${worker.process.pid} died. Restarting...`);
    cluster.fork();
  });

} else {
  app.listen(port, () => {
    console.log(`✅ Worker ${process.pid} running on port ${port}`);
  });
}
