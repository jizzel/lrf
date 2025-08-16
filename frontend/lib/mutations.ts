import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from './api';

export function useCancelLeaveRequest() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) =>
            apiFetch<{ id: string; status: string }>(`/leave-requests/${id}/cancel`, {
                method: 'PATCH'
            }),
        onSuccess: (_data, id) => {
            // Update relevant caches
            queryClient.invalidateQueries({ queryKey: ['leave-requests'] }).then(() =>
                queryClient.invalidateQueries({ queryKey: ['leave-request', id] }));
            queryClient.invalidateQueries({ queryKey: ['leave-request', id] }).then(() =>
                queryClient.invalidateQueries({ queryKey: ['leave-requests'] }));
        }
    });
}


export function useAdminDecision() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, decision }: { id: string; decision: 'APPROVE' | 'DENY' }) =>
            apiFetch<{ id: string; status: string }>(`/leave-requests/${id}/decision`, {
                method: 'PATCH',
                headers: { 'x-admin': 'true' }, // Mock admin auth
                body: JSON.stringify({ decision })
            }),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ['leave-requests'] }).then(() =>
                queryClient.invalidateQueries({ queryKey: ['leave-request', variables.id] }));
            queryClient.invalidateQueries({ queryKey: ['leave-request', variables.id] }).then(() =>
                queryClient.invalidateQueries({ queryKey: ['leave-requests'] }));
        }
    });
}
