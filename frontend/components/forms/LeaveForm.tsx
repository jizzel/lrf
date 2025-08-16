'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { leaveRequestSchema, LeaveRequestFormData } from '@/lib/validation';
import { Button, TextField, MenuItem, Box, Alert } from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { getEmployeeId } from '@/lib/session';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import {LeaveRequestSummary} from "@/lib/queries";
import {showError, showSuccess} from "@/lib/toast";

export default function LeaveForm() {
    const queryClient = useQueryClient();
    const [overlapError, setOverlapError] = useState('');

    const { control, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } =
        useForm<LeaveRequestFormData>({
            resolver: zodResolver(leaveRequestSchema),
            defaultValues: {
                employeeId: '',
                leaveType: 'Annual',
                startDate: undefined,
                endDate: undefined,
                reason: '',
            }
        });

    // Fill employeeId on mount
    useEffect(() => {
        const id = getEmployeeId();
        if (id) setValue('employeeId', id);
    }, [setValue]);

    const employeeId = watch('employeeId');
    const startDate = watch('startDate');
    const endDate = watch('endDate');

    // Fetch approved leaves for this employee
    const { data: approvedLeaves = [] } = useQuery({
        queryKey: ['leave-requests', 'approved', employeeId],
        enabled: !!employeeId,
        queryFn: () =>
            apiFetch(`/leave-requests?employeeId=${employeeId}`).then((res) =>
                (res as LeaveRequestSummary[]).filter(r => r.status === 'APPROVED')
            )
    });

    // Check overlap
    useEffect(() => {
        if (startDate && endDate && approvedLeaves.length > 0) {
            const conflict = approvedLeaves.some((leave) => {
                const leaveStart = dayjs(leave.start_date);
                const leaveEnd = dayjs(leave.end_date);
                return dayjs(startDate).isSame(leaveEnd) || dayjs(startDate).isAfter(leaveEnd) &&
                    dayjs(endDate).isSame(leaveStart) || dayjs(endDate).isAfter(leaveStart);
            });
            setOverlapError(conflict ? 'These dates overlap with an existing approved leave.' : '');
        } else {
            setOverlapError('');
        }
    }, [startDate, endDate, approvedLeaves]);

    const mutation = useMutation({
        mutationFn: (data: LeaveRequestFormData) =>
            apiFetch<{ id: string; status: string }>('/leave-requests', {
                method: 'POST',
                body: JSON.stringify(data),
            }),
        onSuccess: (data) => {
            showSuccess(`Leave request created with ID: ${data.id} (status: ${data.status})`);
            queryClient.invalidateQueries({ queryKey: ['leave-requests'] });
        },
        onError: (err: Error) => {
            showError(err.message || 'Failed to create leave request');
        }
    });

    const onSubmit = (data: LeaveRequestFormData) => {
        if (overlapError) return;
        mutation.mutate(data);
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: 400 }}
        >
            <Controller
                name="employeeId"
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        label="Employee ID"
                        fullWidth
                        size="small"
                        disabled
                        error={!!errors.employeeId}
                        helperText={errors.employeeId?.message}
                    />
                )}
            />

            <Controller
                name="leaveType"
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        label="Leave Type"
                        select
                        fullWidth
                        size="small"
                        error={!!errors.leaveType}
                        helperText={errors.leaveType?.message}
                    >
                        <MenuItem value="Annual">Annual</MenuItem>
                        <MenuItem value="Sick">Sick</MenuItem>
                        <MenuItem value="Unpaid">Unpaid</MenuItem>
                    </TextField>
                )}
            />

            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <Controller
                    name="startDate"
                    control={control}
                    render={({ field }) => (
                        <DatePicker
                            label="Start Date"
                            value={field.value ? dayjs(field.value) : null}
                            onChange={(date) => field.onChange(date ? date.toDate() : null)}
                            slotProps={{
                                textField: {
                                    size: 'small',
                                    fullWidth: true,
                                    error: !!errors.startDate,
                                    helperText: errors.startDate?.message
                                }
                            }}
                        />
                    )}
                />
                <Controller
                    name="endDate"
                    control={control}
                    render={({ field }) => (
                        <DatePicker
                            label="End Date"
                            value={field.value ? dayjs(field.value) : null}
                            onChange={(date) => field.onChange(date ? date.toDate() : null)}
                            slotProps={{
                                textField: {
                                    size: 'small',
                                    fullWidth: true,
                                    error: !!errors.endDate,
                                    helperText: errors.endDate?.message
                                }
                            }}
                        />
                    )}
                />
            </LocalizationProvider>

            <Controller
                name="reason"
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        label="Reason (optional)"
                        multiline
                        rows={3}
                        fullWidth
                        size="small"
                        error={!!errors.reason}
                        helperText={errors.reason?.message}
                    />
                )}
            />

            {overlapError && (
                <Alert severity="error">{overlapError}</Alert>
            )}

            <Button
                type="submit"
                variant="contained"
                disabled={isSubmitting || mutation.isPending || !!overlapError}
            >
                {mutation.isPending ? 'Submitting...' : 'Submit'}
            </Button>
        </Box>
    );
}
