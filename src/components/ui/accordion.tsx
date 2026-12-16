import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { cn } from "@/lib/utils"
import { Icon } from "@/components/atoms/icon"

function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return <AccordionPrimitive.Root data-slot="accordion" className={cn("flex w-full flex-col gap-3", className)} {...props} />
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden", className)}
      {...props}
    />
  )
}

function AccordionTrigger({ className, children, ...props }: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/trigger w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-light-primary/50",
          className
        )}
        {...props}
      >
        <span className="font-title text-title-md text-light-on-surface">{children}</span>
        <Icon name="expand_more" size={20} className="shrink-0 text-light-on-surface-variant group-aria-expanded/trigger:hidden" />
        <Icon name="expand_less" size={20} className="shrink-0 text-light-primary hidden group-aria-expanded/trigger:inline-block" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({ className, children, ...props }: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel data-slot="accordion-content" keepMounted {...props}>
      <div className={cn("px-5 pb-4 font-body text-body-md text-light-on-surface-variant", className)}>{children}</div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
