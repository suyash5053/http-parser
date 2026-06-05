import net from "node:net";
import { Buffer } from "node:buffer";
import { log } from "node:console";
import parseRequest from "./lib/parseRequest";
import sendResponse from "./lib/sendResponse";

const PORT = 9000;

const server = net.createServer((socket) => {
  let chunks: Buffer[] = [];
  socket.on("data", (chunk: Buffer) => {
    chunks.push(chunk);
    const raw = Buffer.concat(chunks);

    if (chunk.indexOf("\r\n\r\n") !== -1) {
      log("headers complete");
      const headerSection = raw
        .subarray(0, raw.indexOf("\r\n\r\n"))
        .toString("utf8");
      parseRequest(headerSection);
      sendResponse(
        socket,
        200,
        "OK",
        { "Content-Type": "text/plain" },
        "Hello World",
      );
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
