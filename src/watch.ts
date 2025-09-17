Bun.spawn(["sass", "--watch", "styles/all.scss", "public/generated/styles.css"], {
    stdin: "inherit",
    stdout: "inherit",
    stderr: "inherit",
});
Bun.spawn(["bun", "run", "--watch", "src/index.ts"], {
    stdin: "inherit",
    stdout: "inherit",
    stderr: "inherit",
});

process.on("SIGINT", async () => {
    console.log("Stopping...");
})
