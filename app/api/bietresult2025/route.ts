// import { prisma } from "@/lib/prisma"; // Ensure this import is at the top
import { NextResponse } from "next/server";
import puppeteer from "puppeteer";

export const maxDuration = 120;  // Extended for batch processing

interface StudentResult {
  rollNo: string;
  name: string | null;
  sgpa: string | null;
  success: boolean;
  error?: string;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const startRoll = parseInt(searchParams.get("start") || "2400430400001");
  const endRoll = parseInt(searchParams.get("end") || "2400430400056");
  const session = searchParams.get("session") || "13";
  const semester = searchParams.get("semester") || "1";

  const results: StudentResult[] = [];

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--disable-gpu'
      ]
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 768 });

    // Navigate to form page once



    // Process each roll number
    for (let rollNum = startRoll; rollNum <= endRoll; rollNum++) {
      await page.goto("https://www.bietjhs.ac.in/result2019/GetResultodd.aspx", {
        waitUntil: "networkidle2",
        timeout: 30000
      });
      const rollNo = rollNum.toString().padStart(12, '0');

      try {

        // Fill form
        await page.select("#ddlSession", session);
        await page.select("#ddlSemester", semester);
        await page.click("#txtRollNo");  // Clear existing text
        await page.keyboard.down('Control');
        await page.keyboard.press('a');
        await page.keyboard.up('Control');
        await page.type("#txtRollNo", rollNo, { delay: 30 });

        // Submit and wait
        const submitPromise = page.click("#btnSubmit");
        const sgpaPromise = page.waitForSelector("#lbloSGPA", { timeout: 10000 }).catch(() => null);

        await Promise.all([submitPromise, sgpaPromise]);

        await new Promise(resolve => setTimeout(resolve, 1000));

        // Extract SGPA
        const sgpaData = await page.evaluate(() => {
          const sgpaElement = document.querySelector("#lbloSGPA") as HTMLElement;
          return sgpaElement?.textContent?.trim() || null;
        });

        // Extract Name
        const Name = await page.evaluate(() => {
          const nameElement = document.querySelector("#lblSName") as HTMLElement;
          return nameElement?.textContent?.trim() || null;
        });

        results.push({
          rollNo,
          name: Name,
          sgpa: sgpaData,
          success: !!sgpaData
        });

        console.log(`Processed ${rollNo}: SGPA = ${sgpaData || 'N/A'}`);

        // Save to Database - REMOVED


        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (rollError: any) {
        results.push({
          rollNo,
          name: null,
          sgpa: null,
          success: false,
          error: rollError?.message || "Unknown error"
        });
      }

      // Small delay between requests to be respectful
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    return NextResponse.json({
      success: true,
      total: results.length,
      results,
      summary: {
        processed: results.length,
        withResults: results.filter(r => r.success).length,
        failed: results.filter(r => !r.success).length
      }
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error?.message || "Internal Server Error",
      results
    }, { status: 500 });
  } finally {
    if (browser) await browser.close();
  }
}
