import * as LabelPrimitive from '@radix-ui/react-label';
import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';

type LabelProps = ComponentProps<typeof LabelPrimitive.Root>;

export function Label({ className, ...props }: LabelProps) {
    return (
        <LabelPrimitive.Root
        className={cn(
            "text-body-01-bold text-text-primary leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
            className,
        )}
        {...props}
        />
    )
}