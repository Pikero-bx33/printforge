import NotFoundUI from '@/app/components/NotFoundUI'

export default function ModelNotFound() {
  return (
    <NotFoundUI
      title="Model Not Found"
      subtitle="We can't find the requested model"
      linkText="See all models"
      linkHref="/3d-models"
    />
  )
}