import NotFoundUI from "@/app/components/NotFoundUI"

export default function NotFound() {
  return (
    <NotFoundUI
      title="Page Not Found"
      subtitle="Sorry, we couldn&apos;t find the requested page!"
      linkHref="/"
      linkText="Go Back Home"
    />
  )
}