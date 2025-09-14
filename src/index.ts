import { Elysia, file } from "elysia";
import * as sass from "sass";

const app = new Elysia()
    .get("/", () => file("public/index.html"))
    .get("/styles.css", () =>
        new Response(sass.compile("styles/all.scss").css, {headers: {"Content-Type": "text/css"}})
    )
    .get("/fonts/:file", ({params: {file}}) => Bun.file(`public/fonts/${file}`))
    .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
