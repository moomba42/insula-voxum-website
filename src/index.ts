import { Elysia } from "elysia";

const staticHeaders: Headers = new Headers({
    "Cache-Control": "public", // max 1 day private cache
    "Last-Modified": new Date().toUTCString(), // refresh everything every time the server is restarted
});

const cacheLifetimeMillis = 24 * 60 * 60 * 1000;

const routeMap: { [key: string]: string } = {
    "/": "/index.html",
    "/gallery": "/gallery.html",
    "/members": "/members.html",
    "/404": "/404.html"
};

const app = new Elysia()
    .get("*", async (context) => {
        const path = routeMap[context.path] ?? context.path;
        const file = Bun.file("public" + path);
        if (await file.exists()) {
            const finalHeaders = new Headers(staticHeaders);
            const expiresAt = new Date();
            expiresAt.setTime(expiresAt.getTime() + cacheLifetimeMillis);
            finalHeaders.append("Expires", expiresAt.toUTCString());
            return new Response(file, {headers: finalHeaders});
        } else {
            return context.redirect("/404", 301);
        }
    })
    .listen(3000);

console.log(
    `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
