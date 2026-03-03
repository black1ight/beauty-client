import { jwtVerify } from "jose"
import { NextRequest, NextResponse } from "next/server"
import { EnumTokens } from "./services/auth/auth.helper"

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!)

type Role = "CLIENT" | "PROVIDER"

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get(EnumTokens.ACCESS_TOKEN)?.value

  /* ─────────────────────────────
   * 1️⃣ SAFE ZONE: /auth
   * ───────────────────────────── */
  if (pathname === "/auth") {
    // есть токен → пробуем пустить по роли
    if (token) {
      try {
        const { payload } = await jwtVerify(token, JWT_SECRET)
        const role = payload.role as Role
        return redirectByRole(role, request)
      } catch {
        // битый токен — чистим и пускаем на /auth
        const res = NextResponse.next()
        res.cookies.delete(EnumTokens.ACCESS_TOKEN)
        return res
      }
    }

    // токена нет — спокойно открываем /auth
    return NextResponse.next()
  }

  /* ─────────────────────────────
   * 2️⃣ НЕ АВТОРИЗОВАН
   * ───────────────────────────── */
  if (!token) {
    return NextResponse.redirect(new URL("/auth", request.url))
  }

  /* ─────────────────────────────
   * 3️⃣ ПРОВЕРКА JWT
   * ───────────────────────────── */
  let role: Role
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    role = payload.role as Role
    console.log(role)
  } catch {
    const res = NextResponse.redirect(new URL("/auth", request.url))
    res.cookies.delete(EnumTokens.ACCESS_TOKEN)
    return res
  }

  /* ─────────────────────────────
   * 4️⃣ ДОСТУП ПО РОЛИ
   * ───────────────────────────── */
  if (pathname.startsWith("/client/profile") && role !== "CLIENT") {
    return redirectByRole(role, request)
  }

  if (pathname.startsWith("/provider/dashboard") && role !== "PROVIDER") {
    return redirectByRole(role, request)
  }

  return NextResponse.next()
}

/* ─────────────────────────────
 * ROLE REDIRECT
 * ───────────────────────────── */
function redirectByRole(role: Role, request: NextRequest) {
  const target = role === "CLIENT" ? "/client/profile" : "/provider/dashboard"

  // защита от редиректа на себя
  if (request.nextUrl.pathname.startsWith(target)) {
    return NextResponse.next()
  }

  return NextResponse.redirect(new URL(target, request.url))
}

/* ─────────────────────────────
 * MATCHER
 * ───────────────────────────── */
export const config = {
  matcher: ["/auth", "/client/:path*", "/provider/:path*"],
}
