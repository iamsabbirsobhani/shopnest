'use server'

export async function signIn(formData: { email: string; password: string }) {
    // Demo mode - accept any email/password combination
    if (!formData.email || !formData.email.includes('@')) {
        throw new Error('Please enter a valid email address');
    }

    if (!formData.password || formData.password.length < 3) {
        throw new Error('Password must be at least 3 characters long');
    }

    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Return demo user data (client will handle localStorage)
    return {
        email: formData.email,
        name: formData.email.split('@')[0], // Use email prefix as name
        isDemo: true,
        loginTime: new Date().toISOString(),
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
            formData.email.split('@')[0]
        )}&background=3B82F6&color=fff&size=128`,
    };
}

export async function signUp(formData: { name: string; email: string; password: string }) {
    // Demo mode - accept any email/password combination
    if (!formData.email || !formData.email.includes('@')) {
        throw new Error('Please enter a valid email address');
    }

    if (!formData.password || formData.password.length < 3) {
        throw new Error('Password must be at least 3 characters long');
    }

    if (!formData.name || formData.name.trim().length < 2) {
        throw new Error('Please enter your full name');
    }

    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Return demo user data (client will handle localStorage)
    return {
        email: formData.email,
        name: formData.name,
        isDemo: true,
        loginTime: new Date().toISOString(),
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
            formData.name
        )}&background=3B82F6&color=fff&size=128`,
    };
}