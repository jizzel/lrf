import {useQuery, UseQueryOptions} from '@tanstack/react-query';
import { apiFetch } from './api';
import { getEmployeeId } from './session';

export interface LeaveRequestSummary {
    id: string;
    leave_type: 'Annual' | 'Sick' | 'Unpaid';
    start_date: string;
    end_date: string;
    status: 'PENDING' | 'APPROVED' | 'DENIED' | 'CANCELLED';
}

export function useMyLeaveRequests() {
    const employeeId = getEmployeeId();

    return useQuery<LeaveRequestSummary[]>({
        queryKey: ['leave-requests', employeeId],
        queryFn: () => {
            if (!employeeId) {
                return Promise.resolve([]);
            }
            return apiFetch<LeaveRequestSummary[]>(`/leave-requests?employeeId=${encodeURIComponent(employeeId)}`);
        },
        enabled: !!employeeId
    });
}


export interface LeaveRequestDetail {
    id: string;
    employeeId: string;
    leave_type: 'Annual' | 'Sick' | 'Unpaid';
    start_date: string;
    end_date: string;
    reason?: string;
    status: 'PENDING' | 'APPROVED' | 'DENIED' | 'CANCELLED';
    created_at?: string;
    updated_at?: string;
}

export function useLeaveRequest(id: string) {
    return useQuery<LeaveRequestDetail>({
        queryKey: ['leave-request', id],
        queryFn: () => apiFetch<LeaveRequestDetail>(`/leave-requests/${id}`),
        enabled: !!id
    });
}
export function useLeaveRequests(
    employeeId: string,
    options?: Omit<UseQueryOptions<LeaveRequestSummary[], Error>, 'queryKey' | 'queryFn'>
) {
    return useQuery({
        queryKey: ['leave-requests', employeeId],
        queryFn: () =>
            apiFetch<LeaveRequestSummary[]>(`/leave-requests?employeeId=${employeeId}`),
        enabled: !!employeeId,
        ...options
    });
}

export function useApprovedLeaves(employeeId: string) {
    return useLeaveRequests(employeeId, {
        select: (data) => data.filter((req) => req.status === 'APPROVED')
    });
}


