import * as React from "react"

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "warning"
}) {
  const baseStyle = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"

  let variantStyle = ""
  switch (variant) {
    case "default":
      variantStyle = "border-transparent bg-blue-600 text-white hover:bg-blue-700"
      break
    case "secondary":
      variantStyle = "border-transparent bg-gray-200 text-gray-900 hover:bg-gray-300"
      break
    case "destructive":
      variantStyle = "border-transparent bg-red-500 text-white hover:bg-red-600"
      break
    case "outline":
      variantStyle = "text-gray-900 border-gray-300"
      break
    case "success":
      variantStyle = "border-transparent bg-green-100 text-green-800 hover:bg-green-200"
      break
    case "warning":
      variantStyle = "border-transparent bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      break
  }

  return (
    <div className={`${baseStyle} ${variantStyle} ${className}`} {...props} />
  )
}
