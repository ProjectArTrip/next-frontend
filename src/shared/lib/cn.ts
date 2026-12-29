import {clsx, type ClassValue} from "clsx";
import {extendTailwindMerge} from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "headline",
        "title-01-bold",
        "title-01-light",
        "title-02-bold",
        "title-02-light",
        "body-01-bold",
        "body-01-regular",
        "body-01-light",
        "body-02-bold",
        "body-02-regular",
        "body-02-light",
        "body-03-regular",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
