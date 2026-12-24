import {existsSync, readFile} from "node:fs";
import {createServer} from "node:http";
import open from "open";
import sirv from "sirv";

if (!["index.html", "404.html", "404.css"].every(file => existsSync(`build/${file}`))) {
    console.error("Build not found. Run npm run build");
    process.exit(1);
}

const host = "127.0.0.1";
const server = createServer(sirv("build", {
    dev: true,
    onNoMatch(req, res) {
        res.writeHead(404, {"Content-Type": "text/html; charset=utf-8"});
        if (req.method === "HEAD") return res.end();
        readFile("build/404.html", (error, html) => res.end(error ? "404 Not Found" : html));
    }
}));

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
