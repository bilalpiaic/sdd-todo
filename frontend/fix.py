with open('/home/droid/projects/fastapi-hello-world/frontend/src/app/erp/page.tsx', 'r') as f:
    content = f.read()
content = content.replace('tickFormatter={(val) => `\\$\\{val / 1000\\}k`}', 'tickFormatter={(val) => `$${val / 1000}k`}')
with open('/home/droid/projects/fastapi-hello-world/frontend/src/app/erp/page.tsx', 'w') as f:
    f.write(content)
