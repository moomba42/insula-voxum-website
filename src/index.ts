import { Elysia } from "elysia";

const staticHeaders: HeadersInit = {
    "Cache-Control": "public", // max 1 day private cache
    "Last-Modified": new Date().toUTCString() // refresh everything every time the server is restarted
}

const routeMap: { [key: string]: string } = {
    "/": "/index.html",
    "/gallery": "/gallery.html",
    "/members": "/members.html",
    "/404": "/404.html"
};

const app = new Elysia()
    .get("*", async (context) => {
        const path = routeMap[context.path] ?? context.path;
        const file = Bun.file("public"+path);
        if(await file.exists()) {
            return new Response(file, {headers: staticHeaders});
        } else {
            return context.redirect("/404", 301);
        }
    })
    .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
