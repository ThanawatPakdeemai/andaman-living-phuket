"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "@/lib/utils"
import { Icon } from "@/components/atoms/icon"
import { useI18n } from "@/i18n/use-i18n"

const Dialog = DialogPrimitive.Root
const DialogClose = DialogPrimitive.Close

function DialogContent({ className, children, ...props }: DialogPrimitive.Popup.Props) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-light-on-surface/50 transition-opacity duration-surface-enter data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <DialogPrimitive.Popup
          data-slot="dialog-content"
          className={cn(
            "pointer-events-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-2xl w-full p-6 shadow-xl flex flex-col gap-4 max-h-[90vh] overflow-y-auto outline-none transition-[opacity,transform] duration-surface-enter ease-surface-enter data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95",
            className
          )}
          {...props}
        >
          {children}
        </DialogPrimitive.Popup>
      </div>
    </DialogPrimitive.Portal>
  )
}

function DialogHeader({ children }: { children: React.ReactNode }) {
  const { t } = useI18n()
  return (
    <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-3">
      <div>{children}</div>
      <DialogPrimitive.Close
        aria-label={t.list.closeDialog}
        className="shrink-0 w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
      >
        <Icon name="close" size={20} />
      </DialogPrimitive.Close>
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return <DialogPrimitive.Title className={cn("font-title text-title-lg text-light-on-surface", className)} {...props} />
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return <DialogPrimitive.Description className={cn("font-body text-body-sm text-light-on-surface-variant", className)} {...props} />
}

export { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogDescription }
