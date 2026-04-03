import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid w-full gap-2", className)}
      {...props}
    />
  )
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "group/radio-group-item peer relative flex aspect-square size-5 shrink-0 rounded-full border-2 border-slate-200 bg-white transition-all duration-200 outline-none cursor-pointer hover:border-brand-blue hover:shadow-sm focus-visible:ring-4 focus-visible:ring-brand-blue/20 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-brand-blue data-[state=checked]:bg-brand-blue data-[state=checked]:text-white data-[state=checked]:shadow-md data-[checked]:border-brand-blue data-[checked]:bg-brand-blue data-[checked]:text-white data-[checked]:shadow-md",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        className="flex size-full items-center justify-center transition-all duration-200 scale-0 data-[state=checked]:scale-100 data-[checked]:scale-100"
      >
        <span className="block size-2 rounded-full bg-white shadow-sm" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }
