export function logError(message: string, component?: string, error?: any) {
    const prefix = component ? `[${component}] ` : '';
    console.error(`${prefix}${message}`, error || '');
}

export function handleError(error: unknown, component?: string) {
    logError('An error occurred', component, error);
}
