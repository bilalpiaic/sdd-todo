from playwright.sync_api import sync_playwright
import time

def test_webapp():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        print("Testing Todo App at http://localhost:3000...")
        try:
            page.goto("http://localhost:3000")
            page.wait_for_load_state("networkidle")

            # Check title
            title = page.locator("h1").inner_text()
            print(f"Page title: {title}")
            assert "Todo App" in title

            # Add a todo
            todo_title = "Test Todo " + str(time.time())
            page.fill('input[placeholder="What needs to be done?"]', todo_title)
            page.fill('textarea[placeholder="Optional details"]', "This is a test todo")
            page.click('button:text("Add Todo")')

            # Wait for the todo to appear
            page.wait_for_selector(f"text={todo_title}")
            print("Successfully added a todo.")

            # Testing ERP Dashboard
            print("\nTesting ERP Dashboard at http://localhost:3000/erp...")
            page.goto("http://localhost:3000/erp")
            page.wait_for_load_state("networkidle")

            # Check title
            erp_title = page.locator("h1").inner_text()
            print(f"ERP Dashboard title: {erp_title}")
            assert "Enterprise Dashboard" in erp_title or "Dashboard" in erp_title

            print("Successfully verified ERP Dashboard.")

        except Exception as e:
            print(f"Error during testing: {e}")
            page.screenshot(path="error_screenshot.png")
            print("Screenshot saved to error_screenshot.png")
            raise e
        finally:
            browser.close()

if __name__ == "__main__":
    # Wait a bit for servers to start
    print("Waiting for servers to be ready...")
    time.sleep(5)
    test_webapp()
