import net from "node:net";
import { Buffer } from "node:buffer";
import { log } from "node:console";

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
      const request = parseRequest(headerSection);
      log(request);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});

type parsedRequest = {
  method: string;
  path: string;
  protocol: string;
  headers: Record<string, string>;
};

function parseRequest(raw: string): parsedRequest {
  const headerLines = raw.split("\r\n");

  const firstLineArray = headerLines[0].split(" ");
  const method = firstLineArray[0];
  const path = firstLineArray[1];
  const protocol = firstLineArray[2];

  const headers: Record<string, string> = {};

  for (const line of headerLines.slice(1)) {
    if (line === "") continue;
    const colonIndex = line.indexOf(":");
    const key = line.slice(0, colonIndex).toLowerCase();
    const value = line.slice(colonIndex + 1).trim();
    headers[key] = value;
  }

  return {
    method,
    path,
    protocol,
    headers,
  };
}
