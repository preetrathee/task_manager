import { clsx } from "clsx";

export const cn = (...classes: Array<string | boolean | null | undefined>) => clsx(classes);
