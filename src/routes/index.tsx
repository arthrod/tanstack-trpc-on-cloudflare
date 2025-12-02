import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { trpc } from "../utils/trpc";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <Header />
        <ConceptsSection />
        <InteractiveExamples />
        <EffectSection />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="space-y-4 text-center">
      <h1 className="text-4xl font-bold tracking-tight">
        tRPC + TanStack Query
      </h1>
      <p className="text-lg text-muted-foreground">
        End-to-end typesafe APIs with powerful data fetching
      </p>
      <div className="flex justify-center gap-2">
        <Badge variant="secondary">Cloudflare Workers</Badge>
        <Badge variant="secondary">TanStack Router</Badge>
        <Badge variant="outline">Effect Optional</Badge>
      </div>
    </div>
  );
}

function ConceptsSection() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">🔗</span> tRPC
          </CardTitle>
          <CardDescription>Type-safe API layer</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>
            Define procedures on the server, call them from the client with full
            type inference. No code generation, no schemas to sync.
          </p>
          <pre className="rounded bg-muted p-2 text-xs">
            {`// Server
t.router({
  hello: publicProcedure
    .input(z.object({ name: z.string() }))
    .query(({ input }) => \`Hello, \${input.name}\`)
})`}
          </pre>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">⚡</span> TanStack Query
          </CardTitle>
          <CardDescription>Async state management</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>
            Handles caching, background updates, stale data, and more. Combined
            with tRPC, you get type-safe queries with zero boilerplate.
          </p>
          <pre className="rounded bg-muted p-2 text-xs">
            {`// Client
const { data } = useQuery(
  trpc.example.hello.queryOptions({ name: "World" })
)`}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}

function InteractiveExamples() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Interactive Examples</CardTitle>
        <CardDescription>
          Try the API calls below - they hit your Cloudflare Worker in real-time
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="hello">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="hello">Hello Query</TabsTrigger>
            <TabsTrigger value="getItem">GetItem Query</TabsTrigger>
          </TabsList>

          <TabsContent value="hello" className="space-y-4">
            <HelloExample />
          </TabsContent>

          <TabsContent value="getItem" className="space-y-4">
            <GetItemExample />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function HelloExample() {
  const [name, setName] = useState("World");

  const { data, isLoading, isFetching, refetch } = useQuery(
    trpc.example.hello.queryOptions({ name })
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 rounded border bg-background px-3 py-2"
          placeholder="Enter a name"
        />
        <Button onClick={() => refetch()} disabled={isFetching}>
          {isFetching ? "Loading..." : "Refetch"}
        </Button>
      </div>

      <div className="rounded bg-muted p-4">
        <div className="mb-2 text-xs text-muted-foreground">Response:</div>
        {isLoading ? (
          <div className="text-muted-foreground">Loading...</div>
        ) : (
          <pre className="text-sm">{JSON.stringify(data, null, 2)}</pre>
        )}
      </div>

      <div className="rounded border p-4 text-sm">
        <div className="mb-2 font-medium">Code:</div>
        <pre className="text-xs text-muted-foreground">
          {`const { data } = useQuery(
  trpc.example.hello.queryOptions({ name: "${name}" })
)
// → ${JSON.stringify(data)}`}
        </pre>
      </div>
    </div>
  );
}

function GetItemExample() {
  const [id, setId] = useState("1");

  const { data, isLoading, isFetching, error, refetch } = useQuery(
    trpc.example.getItem.queryOptions({ id })
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="flex-1 rounded border bg-background px-3 py-2"
          placeholder="Enter item ID (try '404' for error)"
        />
        <Button onClick={() => refetch()} disabled={isFetching}>
          {isFetching ? "Loading..." : "Refetch"}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Try ID "404" to see error handling
      </p>

      <div className="rounded bg-muted p-4">
        <div className="mb-2 text-xs text-muted-foreground">Response:</div>
        {isLoading ? (
          <div className="text-muted-foreground">Loading...</div>
        ) : error ? (
          <div className="text-destructive">Error: {error.message}</div>
        ) : (
          <pre className="text-sm">{JSON.stringify(data, null, 2)}</pre>
        )}
      </div>

      <div className="rounded border p-4 text-sm">
        <div className="mb-2 font-medium">Code:</div>
        <pre className="text-xs text-muted-foreground">
          {`const { data, error } = useQuery(
  trpc.example.getItem.queryOptions({ id: "${id}" })
)
// data → ${error ? "undefined" : JSON.stringify(data)}
// error → ${error ? `"${error.message}"` : "null"}`}
        </pre>
      </div>
    </div>
  );
}

function EffectSection() {
  return (
    <Card className="border-dashed">
      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle>Effect Integration</CardTitle>
          <Badge variant="outline">Advanced</Badge>
        </div>
        <CardDescription>
          Optional pattern for robust backend logic
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <p className="text-muted-foreground">
          For complex backend operations, this project includes an optional
          Effect setup. Effect provides typed errors, dependency injection, and
          composable business logic.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded bg-muted p-4">
            <div className="mb-2 font-medium">Standard tRPC</div>
            <pre className="text-xs text-muted-foreground">
              {`// Direct implementation
getItem: publicProcedure
  .input(z.object({ id: z.string() }))
  .query(({ input }) => {
    if (input.id === "404") {
      throw new TRPCError({ code: "NOT_FOUND" })
    }
    return { id: input.id, name: "Item" }
  })`}
            </pre>
          </div>

          <div className="rounded bg-muted p-4">
            <div className="mb-2 font-medium">With Effect</div>
            <pre className="text-xs text-muted-foreground">
              {`// Effectful implementation
effectGetItem: publicProcedure
  .input(z.object({ id: z.string() }))
  .query(({ input }) =>
    runTRPC(ExamplePrograms.getItem(input.id))
  )

// Business logic is pure & testable
// Errors are typed & mapped automatically`}
            </pre>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          Both approaches work identically from the client's perspective. Effect
          is useful when you need services (database, config), typed errors, or
          complex async workflows.
        </p>
      </CardContent>
    </Card>
  );
}
