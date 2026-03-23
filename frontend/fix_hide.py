import re

with open('/home/droid/projects/fastapi-hello-world/frontend/src/app/erp/page.tsx', 'r') as f:
    content = f.read()

# Update the aside styling to use CSS classes that truly hide and show it gracefully
# Let's fix the class string to ensure it collapses correctly and plays nice on mobile.
old_aside = "className={`bg-white border-gray-200 flex-shrink-0 transition-all duration-300 z-20 h-screen sticky top-0 flex flex-col absolute md:relative ${isSidebarOpen ? 'w-64 border-r translate-x-0' : 'w-0 border-r-0 -translate-x-full overflow-hidden opacity-0'}`}"

new_aside = "className={`bg-white border-gray-200 flex-shrink-0 transition-all duration-300 z-20 h-screen sticky top-0 flex flex-col absolute md:relative ${isSidebarOpen ? 'w-64 border-r translate-x-0' : 'w-0 -translate-x-full overflow-hidden border-r-0'}`}"

content = content.replace(old_aside, new_aside)

# To ensure the content shifts when the sidebar closes, make sure the main container
# doesn't have an absolute overlay issue on desktop.
# The layout is: flex flex-col md:flex-row

with open('/home/droid/projects/fastapi-hello-world/frontend/src/app/erp/page.tsx', 'w') as f:
    f.write(content)

print("Sidebar hide transition fixed.")
