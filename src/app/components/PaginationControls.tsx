import PaginationButton from "@/app/components/PaginationButton"

type PaginationControlsProps = {
  totalPages: number
  currentPage: number
}

export default function PaginationControls({ totalPages, currentPage }: PaginationControlsProps) {
  /* const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1

    et ensuite dans le return : 
    {pageNumbers.map(page => (
        <PaginationButton
          key={page}
          page={page}
          isActive={page === currentPage}
        />
      ))}
  ) */

  // Construit la liste des pages proches de la page actuelle
  // Ex: page 4 → [3, 4, 5]
  const visiblePages = [
    currentPage - 1,
    currentPage,
    currentPage + 1,
  ].filter(
    page => page >= 1 && page <= totalPages
  )

  // Vérifie si la première et la dernière page
  // sont déjà présentes dans visiblePages
  const showFirstPageButton = !visiblePages.includes(1)
  const showLastPageButton = !visiblePages.includes(totalPages)



  return (
    <div className="flex justify-center gap-1">
      {showFirstPageButton && (
        <PaginationButton page={1}>
          &lt;&lt;
        </PaginationButton>
      )}

      {visiblePages.map(page => (
        <PaginationButton
          key={page}
          page={page}
          isActive={page === currentPage}
        >
          {page}
        </PaginationButton>
      ))}

      {showLastPageButton && (
        <PaginationButton page={totalPages}>
          &gt;&gt;
        </PaginationButton>
      )}
    </div>
  )
}