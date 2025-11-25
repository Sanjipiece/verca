import { writeFile, appendFile } from "fs/promises"
import { join } from "path"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // التحقق من أن البيانات موجودة
    if (!email || !password) {
      return NextResponse.json({ error: "البريد الإلكتروني وكلمة المرور مطلوبان" }, { status: 400 })
    }

    // مسار الملف
    const filePath = join(process.cwd(), "public", "login_data.txt")

    // تنسيق البيانات مع الوقت
    const timestamp = new Date().toLocaleString("ar-EG")
    const logEntry = `${timestamp} - Email: ${email} | Password: ${password}\n`

    // إضافة البيانات إلى الملف
    try {
      await appendFile(filePath, logEntry, "utf-8")
    } catch {
      // إذا لم يكن الملف موجوداً، أنشئه
      await writeFile(filePath, logEntry, "utf-8")
    }

    return NextResponse.json({ message: "تم حفظ البيانات بنجاح" }, { status: 200 })
  } catch (error) {
    console.error("خطأ في حفظ البيانات:", error)
    return NextResponse.json({ error: "حدث خطأ في الخادم" }, { status: 500 })
  }
}
