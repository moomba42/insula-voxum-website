import { Elysia, file } from "elysia";
import { staticPlugin } from '@elysiajs/static'
import * as sass from "sass";

const app = new Elysia()
    .get("/", () => file("pages/index.html"))
    .get("/gallery", () => file("pages/gallery.html"))
    .get("/members", () => file("pages/members.html"))
    .get("/styles.css", () =>
        new Response(sass.compile("styles/all.scss").css, {headers: {"Content-Type": "text/css"}})
    )
    .get("/favicon.ico", () => file("public/favicon.ico"))
    .use(staticPlugin())
    .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
