const EMPLOYEE_KEY = 'employeeId';
const ADMIN_KEY = 'isAdmin';

export function getEmployeeId(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(EMPLOYEE_KEY);
}

export function setEmployeeId(id: string) {
    localStorage.setItem(EMPLOYEE_KEY, id);
}

export function isAdmin(): boolean {
    return localStorage.getItem(ADMIN_KEY) === 'true';
}

export function setAdmin(value: boolean) {
    localStorage.setItem(ADMIN_KEY, value ? 'true' : 'false');
}
