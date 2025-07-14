'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
    // Demo mode - accept any email/password combination
    const data = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
    }

    // For demo purposes, we'll accept any valid email format
    if (!data.email || !data.email.includes('@')) {
        redirect('/error')
    }

    // Store demo user data in localStorage (this will be handled by the client)
    const demoUser = {
        email: data.email,
        name: data.email.split('@')[0], // Use email prefix as name
        isDemo: true,
        loginTime: new Date().toISOString()
    }

    // Note: localStorage can't be set from server actions
    // The client-side form submission will handle this
    // We'll redirect to a page that will set the localStorage

    revalidatePath('/', 'layout')
    redirect('/user/profile/details?login=success&user=' + encodeURIComponent(JSON.stringify(demoUser)))
}

export async function signup(formData: FormData) {
    // Demo mode - accept any email/password combination
    const data = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
        name: formData.get('name') as string,
    }

    // For demo purposes, we'll accept any valid email format
    if (!data.email || !data.email.includes('@')) {
        redirect('/error')
    }

    // Store demo user data in localStorage (this will be handled by the client)
    const demoUser = {
        email: data.email,
        name: data.name || data.email.split('@')[0],
        isDemo: true,
        loginTime: new Date().toISOString()
    }

    // Note: localStorage can't be set from server actions
    // The client-side form submission will handle this
    // We'll redirect to a page that will set the localStorage

    revalidatePath('/', 'layout')
    redirect('/user/profile/details?signup=success&user=' + encodeURIComponent(JSON.stringify(demoUser)))
}