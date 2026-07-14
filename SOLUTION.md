# ✅ SOLUTION — legacy-billing-engine (Daily Boss)

> สำหรับผู้สอน — สภาพ "ผ่านเกณฑ์ทุกข้อ": `npm run build` เขียว · `npm test` 7/7 เขียว
> ด้านล่างเขียนแบบ **model PR description** ให้ใช้เทียบกับ PR ของผู้เรียนได้เลย

---

## Fix 0 — Build ไม่ผ่าน (`src/reporting/statementRenderer.ts`)
**Symptom:** `error TS2305: Module '../types' has no exported member 'Statement'` (และ `StatementLine`)
**Root cause:** โมดูล renderer ยังอ้าง type ชื่อเก่าที่ถูก rename ไปแล้ว (`Statement` → `Invoice`, `StatementLine` → `InvoiceLine`) และใช้ field `amount` ที่ไม่มีจริง (`amountCents`)
**Fix:** เปลี่ยน import/annotation เป็น `Invoice`/`InvoiceLine` และ `line.amount` → `line.amountCents`

## BUG-201 — Mid-cycle upgrade คิดเงินขาด 1 วัน (`prorationService.ts`)
**Symptom:** เปลี่ยนแผนกลางรอบถูกคิดวันคงเหลือน้อยไป 1 วัน (10 แทน 11)
**Root cause:** spec บอก "วันที่เริ่มแล้วนับเต็มวัน" = ปัด **ขึ้น** แต่โค้ดใช้ `Math.floor`
**Fix:** `Math.floor(daysBetween(changeDate, periodEnd))` → `Math.ceil(...)`
**Verify:** 31 วัน, เปลี่ยน 21 ม.ค. 12:00Z → เหลือ 10.5 วัน → 11 วัน → base `3100*11/31 = 1100`

## BUG-202 — Usage ออกบิลเป็น 0 เสมอ (`usageService.ts`)
**Symptom:** invoice บรรทัด Usage = 0 ทั้งที่มี usage จริง
**Root cause:** `records.forEach(async (r) => { ... })` — `forEach` **ไม่ await** callback ที่เป็น async ฟังก์ชันจึง `return total` (=0) ก่อนที่ callback ใดจะบวกค่า
**Fix:** เปลี่ยนเป็น `for (const r of records) { const rate = await ratePerUnit(); total += r.units * rate; }`
(รับได้เช่นกัน: ดึง rate ครั้งเดียวแล้ว `reduce`, หรือ `Promise.all(map)` แล้ว sum)
**Verify:** (100 + 40) × 5 = **700**

## BUG-203 — Invoice ที่มีส่วนลดถูกเก็บภาษีเกิน (`billingService.ts`)
**Symptom:** ใบแจ้งหนี้ที่มี credit มี total สูงกว่าที่ควร
**Root cause:** คิด VAT จาก `subtotalCents` (ก่อนหักส่วนลด) ทั้งที่ spec ให้คิดจาก taxable (หลังหัก)
**Fix:** `taxOf(subtotalCents)` → `taxOf(taxable)`
**Verify:** taxable 1600 → tax **112** (ไม่ใช่ 126)

---

## ตัวเลขรวมหลังแก้ครบ (เคสใน ISSUES.md)
| base | usage | subtotal | discount | tax | **total** |
|---|---|---|---|---|---|
| 1100 | 700 | 1800 | 200 | 112 | **1712** |

## เกณฑ์เทียบ PR ผู้เรียน
- แก้ครบ 4 จุด โดย **ไม่แตะเทสต์** และไม่ over-fix (ไม่ยุ่งสูตร discount/subtotal ที่ถูกอยู่แล้ว)
- PR อธิบายครบ 3 บั๊ก: symptom → root cause → fix (แบบเอกสารนี้)
- ปิดท้ายด้วย `/team-onboarding` ได้คู่มือ ramp-up = คะแนน stretch
