import Image from "next/image"
import type { Model } from "@/app/types/models"

const originalImage = "/placeholder.jpg"
const originalModelPath = "/img/models/1.jpg"

export default function ModelImage({ model, sizes }: { model: Model; sizes: string }) {
  const src = !model.image || model.image === originalModelPath ? originalImage : model.image

  return (
    <Image
      src={src}
      alt={`Illustration for ${model.name}`}
      fill
      sizes={sizes}
      className="object-cover"
    />
  )
}
