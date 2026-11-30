import { z } from "zod";
import { ApiError } from "@/shared/api/client";

const detailTextSchema = z.object({ detail: z.string() });

const validationDetailSchema = z.object({
    detail: z.array(
        z.object({
            loc: z.array(z.union([z.string(), z.number()])),
            msg: z.string(),
        }),
    ),
});

export function getApiErrorMessage(error: unknown): string | undefined {
    if (!(error instanceof ApiError)) return undefined;

    const text = detailTextSchema.safeParse(error.body);
    if (text.success) return text.data.detail;

    const validation = validationDetailSchema.safeParse(error.body);
    if (validation.success) {
        return validation.data.detail
            .map((item) => `${String(item.loc[item.loc.length - 1] ?? "")}: ${item.msg}`)
            .join("\n");
    }

    return undefined;
}