import {chromium} from "playwright";
import assert from "node:assert/strict";
const browser=await chromium.launch({channel:"chrome"});
try{
for(const width of [1440,390,320,499,1024]){
 const page=await browser.newPage({viewport:{width,height:width===390?844:900},isMobile:width<800,hasTouch:width<800,reducedMotion:width===499?"reduce":"no-preference"});
 const errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 page.on("console",m=>{if(m.type()==="error")errors.push(m.text().slice(0,500))});
 await page.goto("http://127.0.0.1:3000/#cara-main");
 await page.waitForTimeout(1300);
 assert.deepEqual(errors,[]);
 console.log(width,await page.locator('.lesson').boundingBox());
 await page.screenshot({path:".next/guide"+width+".jpg"});
 for(const index of [2,0,1]){
 const button=page.locator(".guide li button").nth(index);
 if(width<800)await button.tap();else await button.click();
 await page.waitForTimeout(240);
 assert.equal(await button.getAttribute("aria-pressed"),"true");
 assert.equal(await page.locator(".board b").count(),index+2);
 }
 await page.getByRole("button",{name:"Lanjut",exact:true}).click();
 await page.waitForTimeout(300);
 await page.screenshot({path:".next/end"+width+".jpg"});
 await page.getByRole("button",{name:"Ulangi",exact:true}).click();
 assert.equal(await page.locator(".board b").count(),2);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.close();
}
}finally{await browser.close()}
