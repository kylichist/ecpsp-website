import {existsSync} from "node:fs";
import {createServer} from "node:http";
import open from "open";
import sirv from "sirv";

if (!existsSync("build/index.html")) {
    console.error("Build not found. Run npm run build");
    process.exit(1);
}

const host = "127.0.0.1";
const server = createServer(sirv("build", {single: true, dev: true}));

server.once("error", (error) => {
    if (error.code !== "EADDRINUSE") throw error;
    server.listen(0, host);
});

server.listen(3000, host, async () => {
    const url = `http://${host}:${server.address().port}/`;
    console.log(`Open ${url}`);
    try {
        await open(url);
    } catch {
        console.warn("Не удалось запустить браузер. Откройте ссылку вручную.");
    }
});
