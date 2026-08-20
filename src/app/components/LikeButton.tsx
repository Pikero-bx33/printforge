"use client"

import { useState } from "react"
import { FaHeart, FaRegHeart } from "react-icons/fa6"

type LikeButtonProps = {
  initialLikes: number
  initialLiked?: boolean
}

export default function LikeButton({ initialLikes, initialLiked = false, }: LikeButtonProps) {
  const [isLiked, setIsLiked] = useState(initialLiked)
  const [likes, setLikes] = useState(initialLikes)

  function handleLike() {
    setIsLiked(previous => !previous)

    setLikes(previous =>
      isLiked ? previous - 1 : previous + 1
    )
  }

  return (
    <button
      type="button"
      onClick={handleLike}
      className="flex items-center gap-1"
      aria-pressed={isLiked}
    >
      {isLiked ? (
        <FaHeart className="h-5 w-5 text-red-500" />
      ) : (
        <FaRegHeart className="h-5 w-5 text-gray-400" />
      )}

      <span>{likes}</span>
    </button>
  )
}