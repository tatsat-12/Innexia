"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"

import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-5 shrink-0 items-center justify-center rounded-md border-2 border-slate-300 bg-white transition-all duration-200 outline-none group-has-disabled/field:opacity-50 cursor-pointer hover:border-brand-blue hover:shadow-sm focus-visible:ring-4 focus-visible:ring-brand-blue/20 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-brand-blue data-[state=checked]:bg-brand-blue data-[state=checked]:text-white data-[state=checked]:shadow-md data-[checked]:border-brand-blue data-[checked]:bg-brand-blue data-[checked]:text-white data-[checked]:shadow-md",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        className="flex items-center justify-center text-white transition-all duration-200 [&>svg]:size-3.5 [&>svg]:stroke-[3] scale-0 data-[state=checked]:scale-100 data-[checked]:scale-100"
      >
        <CheckIcon />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
