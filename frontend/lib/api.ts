export async function apiFetch<T>(
    path: string,
    options: RequestInit = {},
    extraHeaders: Record<string, string> = {}
): Promise<T> {
    const requestOptions = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...extraHeaders,
            ...options.headers,
        },
    }
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}${path}`, requestOptions);

    if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || res.statusText);
    }

    return res.json();
}
