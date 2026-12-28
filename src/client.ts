// Ястребцова Таисия
import { createTRPCClient, httpLink } from "@trpc/client";
import type { AppRouter } from "./server";

const client = createTRPCClient<AppRouter>({
    links: [
        httpLink({ url: "http://127.0.0.1:3000" })
    ]
});

async function main() {
    const message = await client.hello.query();
    console.log(message);

    const greeting = await client.greet.query("Таисия");
    console.log(greeting);
}

main().catch(console.error);
