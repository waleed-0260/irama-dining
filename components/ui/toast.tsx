"use client";

import * as React from "react";
import { Toast } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const ToastProvider = Toast.Provider;
const ToastViewport = React.forwardRef<
  React.ComponentRef<typeof Toast.Viewport>,
  React.ComponentPropsWithoutRef<typeof Toast.Viewport>
>(({ className, ...props }, ref) => (
  <Toast.Viewport
    ref={ref}
    className={cn(
      "fixed bottom-0 right-0 z-[100] flex max-h-screen w-full flex-col-reverse gap-2 p-4 sm:bottom-8 sm:right-8 sm:max-w-[360px]",
      className
    )}
    {...props}
  />
));
ToastViewport.displayName = "ToastViewport";

const ToastRoot = React.forwardRef<
  React.ComponentRef<typeof Toast.Root>,
  React.ComponentPropsWithoutRef<typeof Toast.Root>
>(({ className, ...props }, ref) => (
  <Toast.Root
    ref={ref}
    className={cn(
      "group pointer-events-auto relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-lg border border-[#C9A84C]/30 bg-[#162035] p-4 shadow-lg",
      "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full",
      className
    )}
    {...props}
  />
));
ToastRoot.displayName = "ToastRoot";

const ToastAction = React.forwardRef<
  React.ComponentRef<typeof Toast.Action>,
  React.ComponentPropsWithoutRef<typeof Toast.Action>
>(({ className, ...props }, ref) => (
  <Toast.Action
    ref={ref}
    className={cn(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border border-[#C9A84C] bg-transparent px-3 text-sm font-medium text-[#C9A84C] transition-colors hover:bg-[#C9A84C]/10 focus:outline-none",
      className
    )}
    {...props}
  />
));
ToastAction.displayName = "ToastAction";

const ToastClose = React.forwardRef<
  React.ComponentRef<typeof Toast.Close>,
  React.ComponentPropsWithoutRef<typeof Toast.Close>
>(({ className, ...props }, ref) => (
  <Toast.Close
    ref={ref}
    className={cn(
      "absolute right-2 top-2 rounded-md p-1 text-[#7A8BA0] opacity-0 transition-opacity hover:text-[#F5EDD6] focus:opacity-100 focus:outline-none group-hover:opacity-100",
      className
    )}
    toast-close=""
    {...props}
  >
    <X className="h-4 w-4" />
  </Toast.Close>
));
ToastClose.displayName = "ToastClose";

const ToastTitle = React.forwardRef<
  React.ComponentRef<typeof Toast.Title>,
  React.ComponentPropsWithoutRef<typeof Toast.Title>
>(({ className, ...props }, ref) => (
  <Toast.Title ref={ref} className={cn("text-sm font-semibold text-[#F5EDD6]", className)} {...props} />
));
ToastTitle.displayName = "ToastTitle";

const ToastDescription = React.forwardRef<
  React.ComponentRef<typeof Toast.Description>,
  React.ComponentPropsWithoutRef<typeof Toast.Description>
>(({ className, ...props }, ref) => (
  <Toast.Description ref={ref} className={cn("text-sm text-[#7A8BA0]", className)} {...props} />
));
ToastDescription.displayName = "ToastDescription";

export {
  ToastProvider,
  ToastViewport,
  ToastRoot,
  ToastAction,
  ToastClose,
  ToastTitle,
  ToastDescription,
};
