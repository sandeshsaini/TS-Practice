import app from "./app/app.js";
import { connectToDB } from "./config/db.js";

const PORT = process.env.PORT || 3000; 

async function startServer() {
  await connectToDB();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer().catch((error: unknown) => {
  console.error("Failed to start the server", error);
  process.exitCode = 1;
});