import { z } from 'zod';
import dayjs from 'dayjs';

export const leaveRequestSchema = z.object({
    employeeId: z.string().min(1, 'Employee ID is required'),
    leaveType: z.enum(['Annual', 'Sick', 'Unpaid']),
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
    reason: z.string().max(500, 'Reason must be 500 characters or less').optional(),
}).refine(
    (data) => data.endDate >= data.startDate,
    { message: 'End date must be after or equal to start date', path: ['endDate'] }
).refine(
    (data) => dayjs(data.endDate).diff(dayjs(data.startDate), 'day') <= 30,
    { message: 'Maximum leave duration is 30 days', path: ['endDate'] }
);

export type LeaveRequestFormData = z.infer<typeof leaveRequestSchema>;
