import { test } from "@playwright/test";
import { nykka } from "../OOPS/Nykaa/browser";
import { NykaaFunactions } from "../OOPS/Nykaa/functionsNykaa";

test("Verify add to cart with guest and provided no details in address, observe error", async ({
  page,
}) => {
  try {
    const br = new nykka(page);
    await br.brw();

    const fn = new NykaaFunactions(page);
    await fn.search();
    await fn.productAddtoCart();
  } catch (error) {
    throw new Error("Error in test execution: " + error);
  } finally {
    await page.close();
  }
});
