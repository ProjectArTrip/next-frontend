import { cva, type VariantProps } from 'class-variance-authority';
import { Slot} from '@radix-ui/react-slot';
import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';

const buttonVariants = cva(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-button font-bold transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2",
        {
            variants: {
                variant: {
                    primary:
                    "bg-button-dark text-text-white hover:bg-gray-900",
                    outline:
                    "border border-gray-100 bg-gray-0 text-text-primary hover:bg-gray-50",
                },
                size: {
                    default : "h-12 px-6 text-body-01-bold",
                    sm: "h-9 px-3 text-body-02-bold",
                },
            },
            defaultVariants: {
            variant: "primary",
            size: "default",
        },
    }
);

type ButtonProps = ComponentProps<'button'> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean;
    };
    
export const Button = ({ className, variant, size, asChild = false, ...props }: ButtonProps) => { const Comp = asChild ? Slot : 'button';
    return (
        <Comp 
        className={cn(buttonVariants({ variant, size}), className)}
        {...props}
        />
    );
}
