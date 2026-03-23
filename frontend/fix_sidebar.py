import re

with open('/home/droid/projects/fastapi-hello-world/frontend/src/app/erp/page.tsx', 'r') as f:
    content = f.read()

# 1. Add activeTab state
content = content.replace(
    'const [isSidebarOpen, setSidebarOpen] = useState(true);',
    "const [isSidebarOpen, setSidebarOpen] = useState(true);\n  const [activeTab, setActiveTab] = useState('Dashboard');"
)

# 2. Update SidebarItem definition
old_sidebar_item = "const SidebarItem = ({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) => (\n  <div className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${active ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}>\n    <Icon size={20} className={active ? 'text-blue-600' : 'text-gray-500'} />\n    <span className={`font-medium ${active ? 'text-blue-600' : 'text-gray-700'}`}>{label}</span>\n  </div>\n);"

new_sidebar_item = "const SidebarItem = ({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) => (\n  <div onClick={onClick} className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${active ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}>\n    <Icon size={20} className={active ? 'text-blue-600' : 'text-gray-500'} />\n    <span className={`font-medium ${active ? 'text-blue-600' : 'text-gray-700 whitespace-nowrap'}`}>{label}</span>\n  </div>\n);"

content = content.replace(old_sidebar_item, new_sidebar_item)

# 3. Update SidebarItem usages
items = [
    ('BarChart3', 'Dashboard'),
    ('ShoppingCart', 'Sales'),
    ('Package', 'Inventory'),
    ('Users', 'Customers'),
    ('DollarSign', 'Finance'),
    ('Calendar', 'Calendar'),
    ('TrendingUp', 'Reports'),
    ('Settings', 'Settings')
]

for icon, label in items:
    if label == 'Dashboard':
        content = content.replace(f'<SidebarItem icon={{{icon}}} label="{label}" active />', f"<SidebarItem icon={{{icon}}} label=\"{label}\" active={{activeTab === '{label}'}} onClick={{() => setActiveTab('{label}')}} />")
    else:
        content = content.replace(f'<SidebarItem icon={{{icon}}} label="{label}" />', f"<SidebarItem icon={{{icon}}} label=\"{label}\" active={{activeTab === '{label}'}} onClick={{() => setActiveTab('{label}')}} />")

# 4. Remove md:hidden from Menu button
content = content.replace(
    'className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 md:hidden"',
    'className="p-2 rounded-lg text-gray-500 hover:bg-gray-100"'
)

# 5. Fix aside classes
old_aside = "className={`bg-white border-r border-gray-200 w-64 flex-shrink-0 transition-all duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full absolute'} md:relative z-20 h-screen sticky top-0 flex flex-col`}"
new_aside = "className={`bg-white border-gray-200 flex-shrink-0 transition-all duration-300 z-20 h-screen sticky top-0 flex flex-col absolute md:relative ${isSidebarOpen ? 'w-64 border-r translate-x-0' : 'w-0 border-r-0 -translate-x-full overflow-hidden opacity-0'}`}"
content = content.replace(old_aside, new_aside)

with open('/home/droid/projects/fastapi-hello-world/frontend/src/app/erp/page.tsx', 'w') as f:
    f.write(content)

print("Updates applied successfully.")
