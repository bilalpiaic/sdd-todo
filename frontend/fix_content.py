with open('/home/droid/projects/fastapi-hello-world/frontend/src/app/erp/page.tsx', 'r') as f:
    content = f.read()

# Make the content responsive to the active tab
# Replace the fixed text with dynamic text based on active tab
content = content.replace(
    '<h1 className="text-2xl font-bold text-gray-900">Enterprise Dashboard</h1>',
    '<h1 className="text-2xl font-bold text-gray-900">{activeTab === "Dashboard" ? "Enterprise Dashboard" : activeTab}</h1>'
)

# And if they switch away from Dashboard, let's show a placeholder or the same content for now,
# but at least let's change the subtitle to show it's working
content = content.replace(
    '<p className="text-gray-500 text-sm mt-1">Here\'s what\'s happening with your business today.</p>',
    '<p className="text-gray-500 text-sm mt-1">{activeTab === "Dashboard" ? "Here\'s what\'s happening with your business today." : `Manage your ${activeTab.toLowerCase()} operations and data here.`}</p>'
)

with open('/home/droid/projects/fastapi-hello-world/frontend/src/app/erp/page.tsx', 'w') as f:
    f.write(content)

print("Dynamic tab content added.")
