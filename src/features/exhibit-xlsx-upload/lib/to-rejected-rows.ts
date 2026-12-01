import { ApiError } from "@/shared/api/client";
import { exhibitImportRejectionSchema, type ExhibitImportError } from "@/entities/exhibit/model/types";

export const toRejectedRows = (error: unknown): ExhibitImportError[] =>
    error instanceof ApiError ? (exhibitImportRejectionSchema.safeParse(error.body).data?.detail ?? []) : [];
