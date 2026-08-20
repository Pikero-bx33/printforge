import SortButton from "@/app/components/SortButton"
import type { SortControlsProps } from "@/app/types/models"

export default function SortControls({
  startTransition,
}: SortControlsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-gray-600 whitespace-nowrap">
        Sort by:
      </span>

      <div className="flex flex-wrap gap-2">
        <SortButton
          sort="alpha"
          startTransition={startTransition}
        >
          A - Z
        </SortButton>

        <SortButton
          sort="popular"
          startTransition={startTransition}
        >
          Popular
        </SortButton>

        <SortButton
          sort="recent"
          startTransition={startTransition}
        >
          Most Recent
        </SortButton>
      </div>
    </div>
  )
}