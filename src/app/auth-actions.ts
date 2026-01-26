"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(email: string) {
    const cookieStore = await cookies();
    cookieStore.set("session", email, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
    });

    redirect("/projects");
}

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete("session");
    redirect("/login");
}
