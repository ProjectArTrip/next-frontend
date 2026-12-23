"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";
import type { BannerDraft, BannerListItem } from "@/entities/banner/model/types";
import { toKstDate, toVisibleFrom, toVisibleTo } from "@/features/banner-write/lib/visible-period";
import {
    BANNER_TITLE_MAX_LENGTH,
    bannerFormSchema,
    type BannerFormInput,
    type BannerFormOutput,
} from "@/features/banner-write/model/banner-form-schema";
import { useCreateBanner, useUpdateBanner } from "@/features/banner-write/model/use-banner-mutations";
import { BannerImageField } from "@/features/banner-write/ui/banner-image-field";
import { ExhibitSearchField } from "@/features/banner-write/ui/exhibit-search-field";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { Button } from "@/shared/ui/button";
import { DateRangePicker } from "@/shared/ui/date-range-picker";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { FormField } from "@/shared/ui/form-field";
import { Input } from "@/shared/ui/input";
import { Switch } from "@/shared/ui/switch";

interface BannerFormModalProps {
    open: boolean;
    banner: BannerListItem | null;
    onOpenChange: (open: boolean) => void;
}

export function BannerFormModal({ open, banner, onOpenChange }: BannerFormModalProps) {
    const t = useTranslations("banner.form");
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto" aria-describedby={undefined}>
                <DialogHeader>
                    <DialogTitle>{banner ? t("editTitle") : t("createTitle")}</DialogTitle>
                </DialogHeader>
                <BannerForm banner={banner} onSaved={() => onOpenChange(false)} />
            </DialogContent>
        </Dialog>
    );
}

function BannerForm({ banner, onSaved }: { banner: BannerListItem | null; onSaved: () => void }) {
    const t = useTranslations("banner.form");
    const tCommon = useTranslations("common");
    const create = useCreateBanner();
    const update = useUpdateBanner();
    const isPending = create.isPending || update.isPending;
    const saveError = create.error ?? update.error;

    const {
        control,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<BannerFormInput, unknown, BannerFormOutput>({
        resolver: zodResolver(bannerFormSchema),
        defaultValues: {
            title: banner?.title ?? "",
            image: null,
            exhibitId: banner?.exhibitId ?? null,
            displayOrder: banner?.displayOrder ?? 0,
            active: banner?.active ?? true,
            period: {
                startDate: banner?.visibleFrom ? toKstDate(banner.visibleFrom) : "",
                endDate: banner?.visibleTo ? toKstDate(banner.visibleTo) : "",
            },
        },
    });

    const submit = handleSubmit(({ period, ...values }) => {
        const draft: BannerDraft = {
            ...values,
            visibleFrom: toVisibleFrom(period.startDate),
            visibleTo: toVisibleTo(period.endDate),
        };
        if (banner) {
            update.mutate({ bannerId: banner.bannerId, draft }, { onSuccess: onSaved });
        } else {
            create.mutate(draft, { onSuccess: onSaved });
        }
    });

    return (
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <FormField label={t("title")} required error={errors.title && t("errors.title")}>
                <Input {...register("title")} maxLength={BANNER_TITLE_MAX_LENGTH} />
            </FormField>

            <FormField label={t("image")} required group error={errors.image && t("errors.image")}>
                <Controller
                    control={control}
                    name="image"
                    render={({ field }) => (
                        <BannerImageField currentImageUrl={banner?.imageUrl ?? null} onChange={field.onChange} />
                    )}
                />
            </FormField>

            <FormField label={t("exhibit")} required group error={errors.exhibitId && t("errors.exhibit")}>
                <Controller
                    control={control}
                    name="exhibitId"
                    render={({ field }) => <ExhibitSearchField value={field.value} onChange={field.onChange} />}
                />
            </FormField>

            <Controller
                control={control}
                name="period"
                render={({ field }) => (
                    <FormField label={t("period")} required error={errors.period && t("errors.period")}>
                        <DateRangePicker
                            startDate={field.value.startDate}
                            endDate={field.value.endDate}
                            onChange={({ startDate, endDate }) =>
                                field.onChange({ startDate: startDate ?? "", endDate: endDate ?? "" })
                            }
                        />
                    </FormField>
                )}
            />

            <FormField
                label={t("displayOrder")}
                required
                error={errors.displayOrder && t("errors.displayOrder")}
            >
                <Input
                    type="number"
                    min={0}
                    {...register("displayOrder", { valueAsNumber: true })}
                />
            </FormField>

            <label className="flex cursor-pointer items-center justify-between rounded-button border border-gray-100 px-4 py-3 text-body-02-regular text-text-primary">
                {t("active")}
                <Switch {...register("active")} />
            </label>

            {saveError && (
                <p role="alert" className="whitespace-pre-line text-body-02-regular text-red-500">
                    {getApiErrorMessage(saveError) ?? t("saveFailed")}
                </p>
            )}

            <DialogFooter>
                <Button type="submit" variant="primary" className="text-white" disabled={isPending}>
                    {isPending ? tCommon("processing") : banner ? t("edit") : t("create")}
                </Button>
            </DialogFooter>
        </form>
    );
}