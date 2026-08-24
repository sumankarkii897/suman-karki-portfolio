import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { Resend } from "resend";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { ENV } from "./_core/env";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

const contactInputSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").max(254),
  subject: z.string().trim().min(1, "Subject is required").max(150),
  message: z.string().trim().min(1, "Message is required").max(5000),
});

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  contact: router({
    send: publicProcedure.input(contactInputSchema).mutation(async ({ input }) => {
      if (!ENV.resendApiKey || !ENV.contactToEmail || !ENV.contactFromEmail) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message:
            "Contact email is not configured. Set RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL in .env.",
        });
      }

      const resend = new Resend(ENV.resendApiKey);
      const submittedAt = new Date().toISOString();
      const text = [
        `New portfolio inquiry from ${input.name}`,
        "",
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Subject: ${input.subject}`,
        `Submitted: ${submittedAt}`,
        "",
        input.message,
      ].join("\n");
      const html = `
        <h2>New portfolio inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(input.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(input.email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(input.subject)}</p>
        <p><strong>Submitted:</strong> ${escapeHtml(submittedAt)}</p>
        <hr />
        <p>${escapeHtml(input.message).replace(/\n/g, "<br />")}</p>
      `;

      try {
//         console.log("[Contact] FROM:", JSON.stringify(ENV.contactFromEmail));
// console.log("[Contact] TO:", JSON.stringify(ENV.contactToEmail));
        const { data, error } = await resend.emails.send({
          from: ENV.contactFromEmail,
          to: ENV.contactToEmail,
          replyTo: input.email,
          subject: `Portfolio inquiry: ${input.subject}`,
          text,
          html,
        });

        if (error) {
          console.error("[Contact] Resend rejected email:", error);
          throw new TRPCError({
            code: "BAD_GATEWAY",
            message: "Email provider rejected the message. Check your Resend sender/domain settings.",
          });
        }

        return { success: true, id: data?.id ?? null } as const;
      } catch (error) {
        if (error instanceof TRPCError) throw error;
        console.error("[Contact] Failed to send email:", error);
        throw new TRPCError({
          code: "BAD_GATEWAY",
          message: "Could not send the message right now. Please try again later.",
        });
      }
    }),
  }),

  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;
