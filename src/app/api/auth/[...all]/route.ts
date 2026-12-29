
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";
import {
  signupSchema,
  loginSchema,
} from "@/lib/validations/auth";

const handlers = toNextJsHandler(auth);

export const GET = handlers.GET;

export async function POST(request: Request) {
  const pathname = new URL(request.url).pathname;

  if (
    pathname.endsWith("/sign-up/email") ||
    pathname.endsWith("/sign-in/email")
  ) {
    let body: unknown;

    try {
      body = await request.clone().json();
    } catch {
      return Response.json(
        { message: "Invalid request body." },
        { status: 400 }
      );
    }

    const schema = pathname.endsWith("/sign-up/email")
      ? signupSchema
      : loginSchema;

    const result = schema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          message: result.error.issues[0]?.message ?? "Invalid input",
          errors: result.error.flatten(),
        },
        { status: 400 }
      );
    }
  }

  return handlers.POST(request);
}
