
import { z } from "zod";
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";
import {
  signupSchema,
  loginSchema,
} from "@/lib/validations/auth";

const handlers = toNextJsHandler(auth);

export const GET = handlers.GET;

const settingsSchemas = {
  "/update-user": z.strictObject({
    name: z.string().trim().min(2).max(50).optional(),
    image: z.string().max(60000).regex(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/).nullable().optional(),
  }),
  "/change-password": z.object({ currentPassword: z.string().min(1), newPassword: z.string().min(8).max(128), revokeOtherSessions: z.boolean().optional() }),
  "/delete-user": z.strictObject({ password: z.string().min(1) }),
};

export async function POST(request: Request) {
  const match = Object.entries(settingsSchemas).find(([path]) => new URL(request.url).pathname.endsWith(path));
  if (match && !match[1].safeParse(await request.clone().json().catch(() => null)).success) {
    return Response.json({ message: "Invalid input" }, { status: 400 });
  }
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
