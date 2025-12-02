import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { t, publicProcedure } from "../trpc-instance";
import { runTRPC, runTRPCSync, ExamplePrograms } from "../../effect";

export const exampleRouter = t.router({
  // Non-effect routes
  hello: publicProcedure
    .input(z.object({ name: z.string().optional() }))
    .query(async ({ input }) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return {
        greeting: `Hello, ${input.name ?? "World"}!`,
      };
    }),

  getItem: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      if (input.id === "404") {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: `Item ${input.id} not found`,
        });
      }
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return { id: input.id, name: `Item ${input.id}`, price: 100 };
    }),

  // Effect routes
  effectHello: publicProcedure
    .input(z.object({ name: z.string().optional() }))
    .query(({ input }) =>
      runTRPCSync(ExamplePrograms.greet(input.name ?? "World")),
    ),

  effectGetItem: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(({ input }) => runTRPC(ExamplePrograms.getItem(input.id))),
});
