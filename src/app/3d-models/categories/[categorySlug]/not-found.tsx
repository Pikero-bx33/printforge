import NotFoundUI from '@/app/components/NotFoundUI'

export default function ModelNotFound() {
  return (
    <NotFoundUI
      title="Category Not Found"
      subtitle="We can't find the requested category"
      linkText="See all models"
      linkHref="/3d-models"
    />
  )
}