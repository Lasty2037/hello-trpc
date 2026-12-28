// Ястребцова Таисия
import { initTRPC } from "@trpc/server";
import { createHTTPServer } from "@trpc/server/adapters/standalone";
import { z } from "zod";

const t = initTRPC.create();

const appRouter = t.router({
    // Возвращает обычное приветствие
    hello: t.procedure.query(() => {
        return "Hello, World!";
    }),

    // Принимает имя и возвращает приветствие
    greet: t.procedure.input(z.string()).query(({ input }) => {
        return "Привет, " + input + "!";
    })
});

export type AppRouter = typeof appRouter;

const server = createHTTPServer({
    router: appRouter
});

server.listen(3000, "127.0.0.1", () => {
    console.log("Сервер запущен на http://127.0.0.1:3000");
});
