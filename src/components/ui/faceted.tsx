import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export interface FacetedOption {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  count?: number;
}

interface FacetedContextValue {
  value: string | string[];
  onValueChange: (value: string | string[]) => void;
  multiple: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const FacetedContext = React.createContext<FacetedContextValue | null>(null);

function useFaceted() {
  const context = React.useContext(FacetedContext);
  if (!context) {
    throw new Error("useFaceted must be used within a Faceted component");
  }
  return context;
}

interface FacetedProps {
  value: string | string[];
  onValueChange: (value: string | string[]) => void;
  multiple?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function Faceted({
  value,
  onValueChange,
  multiple = false,
  open,
  onOpenChange,
  children,
}: FacetedProps) {
  return (
    <FacetedContext.Provider
      value={{
        value,
        onValueChange,
        multiple,
        open,
        onOpenChange,
      }}
    >
      <Popover open={open} onOpenChange={onOpenChange}>
        {children}
      </Popover>
    </FacetedContext.Provider>
  );
}

export const FacetedTrigger = PopoverTrigger;

export function FacetedContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof PopoverContent>) {
  return (
    <PopoverContent className={cn("w-[200px] p-0", className)} align="start" {...props}>
      <Command>{children}</Command>
    </PopoverContent>
  );
}

export const FacetedInput = CommandInput;
export const FacetedList = CommandList;
export const FacetedEmpty = CommandEmpty;
export const FacetedGroup = CommandGroup;

interface FacetedItemProps {
  value: string;
  children: React.ReactNode;
}

export function FacetedItem({ value, children }: FacetedItemProps) {
  const { value: selectedValue, onValueChange, multiple } = useFaceted();

  const isSelected = multiple
    ? Array.isArray(selectedValue) && selectedValue.includes(value)
    : selectedValue === value;

  const handleSelect = () => {
    if (multiple) {
      const currentValues = Array.isArray(selectedValue) ? selectedValue : [];
      const newValues = isSelected
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value];
      onValueChange(newValues);
    } else {
      onValueChange(value);
    }
  };

  return (
    <CommandItem value={value} onSelect={handleSelect}>
      <Check className={cn("mr-2 h-4 w-4", isSelected ? "opacity-100" : "opacity-0")} />
      {children}
    </CommandItem>
  );
}

interface FacetedBadgeListProps {
  options?: FacetedOption[];
  placeholder?: string;
}

export function FacetedBadgeList({
  options = [],
  placeholder = "Select options...",
}: FacetedBadgeListProps) {
  const { value, multiple } = useFaceted();

  if (multiple && Array.isArray(value) && value.length > 0) {
    return (
      <div className="flex flex-wrap gap-1">
        {value.slice(0, 2).map((selectedValue) => {
          const option = options.find((opt) => opt.value === selectedValue);
          return (
            <Badge key={selectedValue} variant="secondary">
              {option?.label || selectedValue}
            </Badge>
          );
        })}
        {value.length > 2 && <Badge variant="secondary">+{value.length - 2} more</Badge>}
      </div>
    );
  }

  if (!multiple && typeof value === "string" && value) {
    const option = options.find((opt) => opt.value === value);
    return option?.label || value;
  }

  return (
    <span className="text-muted-foreground">
      {placeholder}
      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
    </span>
  );
}
