"use client"

import { DocumentGeneratorMain } from "@/components/document-generator-main"
import { Toaster } from "@/components/ui/toaster"

export default function Home() {
  return (
    <>
      <DocumentGeneratorMain />
      <Toaster />
    </>
  )
}
