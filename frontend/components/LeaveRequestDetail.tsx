'use client';

import { useLeaveRequest } from '@/lib/queries';
import {CircularProgress, Typography, Box, Divider, Button} from '@mui/material';
import {useState} from "react";
import {useAdminDecision, useCancelLeaveRequest} from "@/lib/mutations";
import {isAdmin} from "@/lib/session";

export default function LeaveRequestDetail({ id }: { id: string }) {
    const { data, isLoading, isError } = useLeaveRequest(id);
    const cancelMutation = useCancelLeaveRequest();
    const decisionMutation = useAdminDecision();
    const [confirming, setConfirming] = useState(false);

    console.log(data)
    if (isLoading) return <CircularProgress />;
    if (isError) return <Typography color="error">Failed to load request.</Typography>;
    if (!data) return <Typography>No data found.</Typography>;

    const handleCancel = () => {
        if (!confirming) {
            setConfirming(true);
            return;
        }
        cancelMutation.mutate(id, {
            onSuccess: () => setConfirming(false)
        });
    };

    const handleDecision = (decision: 'APPROVE' | 'DENY') => {
        decisionMutation.mutate({ id, decision });
    };

    const canCancel = data.status === 'PENDING';
    const canDecide = isAdmin() && data.status === 'PENDING';

    return (
        <Box sx={{ maxWidth: 500 }}>
            <Typography variant="h6" gutterBottom>Leave Request Detail</Typography>
            <Divider sx={{ mb: 2 }} />

            <Typography><strong>ID:</strong> {data.id}</Typography>
            <Typography><strong>Employee ID:</strong> {data.employeeId}</Typography>
            <Typography><strong>Type:</strong> {data.leave_type}</Typography>
            <Typography><strong>Start:</strong> {data.start_date}</Typography>
            <Typography><strong>End:</strong> {data.end_date}</Typography>
            {data.reason && (
                <Typography><strong>Reason:</strong> {data.reason}</Typography>
            )}
            <Typography><strong>Status:</strong> {data.status}</Typography>
            {data.created_at && (
                <Typography><strong>Created At:</strong> {data.created_at}</Typography>
            )}
            {data.updated_at && (
                <Typography><strong>Updated At:</strong> {data.updated_at}</Typography>
            )}

            {canCancel && (
                <Box sx={{ mt: 2 }}>
                    <Button
                        variant="contained"
                        color={confirming ? 'error' : 'warning'}
                        disabled={cancelMutation.isPending}
                        onClick={handleCancel}
                    >
                        {cancelMutation.isPending
                            ? 'Cancelling...'
                            : confirming
                                ? 'Click again to confirm'
                                : 'Cancel Request'}
                    </Button>
                </Box>
            )}

            {canDecide && (
                <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                    <Button
                        variant="contained"
                        color="success"
                        disabled={decisionMutation.isPending}
                        onClick={() => handleDecision('APPROVE')}
                    >
                        Approve
                    </Button>
                    <Button
                        variant="contained"
                        color="error"
                        disabled={decisionMutation.isPending}
                        onClick={() => handleDecision('DENY')}
                    >
                        Deny
                    </Button>
                </Box>
            )}
        </Box>
    );
}
