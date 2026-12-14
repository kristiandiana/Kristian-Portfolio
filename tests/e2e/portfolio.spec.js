import {test,expect} from "@playwright/test";

for (const width of [360,1440]) {
  test("direct navigation and solve at "+width, async ({page})=>{
    await page.setViewportSize({width,height:844});
    await page.goto("/");
    const cube = page.locator(".cube-view");
    const before = await cube.getAttribute("style");
    await page.locator(".cube-stage").press("ArrowRight");
    await expect(cube).not.toHaveAttribute("style",before);
    const rotated = await cube.getAttribute("style");
    const bounds = await cube.boundingBox();
    const x = bounds.x + bounds.width / 2, y = bounds.y + bounds.height / 2;
    await page.mouse.move(x,y);
    await page.mouse.down();
    await page.mouse.move(x+45,y+20);
    await page.mouse.up();
    await expect(cube).not.toHaveAttribute("style",rotated);
    for(const name of ["contact","projects","contact","about","experience"]){
      await page.locator("nav a[href='#"+name+"']").click();
      await expect(page.locator("main h1")).toBeVisible();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      if(name==="about") await expect(page.locator(".progress")).toContainText("3 / 4");
    }
    await page.getByText("Watch the J-perm").click();
    await page.getByText("Skip J-perm").click();
    await expect(page.locator(".progress")).toContainText("Solved");
    await page.getByText("Motion on").click();
    await expect(page.getByText("Watch the J-perm")).toHaveCount(0);
  });
}
test("direct contact with reduced motion",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/#contact");
  await expect(page.locator(".contact-email")).toBeVisible();
  await expect(page.locator(".turning")).toHaveCount(0);
});
