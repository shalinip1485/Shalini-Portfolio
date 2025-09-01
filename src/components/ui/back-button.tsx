"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export function BackButton() {
  const router = useRouter()

  return (
    <Button
      onClick={() => router.back()}
      className="group fixed overflow-hidden bottom-6 left-0 right-0 z-50 mx-auto w-fit cursor-pointer"
    >
      <span className="w-20 translate-x-2 transition-opacity duration-500 group-hover:opacity-0">
        Back
      </span>
      <i className="absolute inset-0 z-10 grid w-1/4 place-items-center bg-gray-200/15 transition-all duration-500 group-hover:w-full">
        <ArrowLeft
          className="opacity-100"
          size={16}
          strokeWidth={2}
          aria-hidden="true"
        />
      </i>
    </Button>
  )
}
