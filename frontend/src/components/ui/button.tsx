import * as React from "react"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseStyle = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"

    let variantStyle = ""
    switch (variant) {
      case "default":
        variantStyle = "bg-blue-600 text-white hover:bg-blue-700"
        break
      case "destructive":
        variantStyle = "bg-red-500 text-white hover:bg-red-600"
        break
      case "outline":
        variantStyle = "border border-gray-300 bg-white hover:bg-gray-100 text-gray-700"
        break
      case "secondary":
        variantStyle = "bg-gray-200 text-gray-900 hover:bg-gray-300"
        break
      case "ghost":
        variantStyle = "hover:bg-gray-100 hover:text-gray-900 text-gray-600"
        break
      case "link":
        variantStyle = "text-blue-600 underline-offset-4 hover:underline"
        break
    }

    let sizeStyle = ""
    switch (size) {
      case "default":
        sizeStyle = "h-10 px-4 py-2"
        break
      case "sm":
        sizeStyle = "h-9 rounded-md px-3"
        break
      case "lg":
        sizeStyle = "h-11 rounded-md px-8"
        break
      case "icon":
        sizeStyle = "h-10 w-10"
        break
    }

    return (
      <button
        className={`${baseStyle} ${variantStyle} ${sizeStyle} ${className || ""}`}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
