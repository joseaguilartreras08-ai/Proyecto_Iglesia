import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = ComponentProps<"div"> & { angosto?: boolean };

export function Container({ angosto, className, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        angosto ? "max-w-3xl" : "max-w-7xl",
        className,
      )}
      {...props}
    />
  );
}
