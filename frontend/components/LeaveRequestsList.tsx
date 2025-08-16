'use client';

import { useMyLeaveRequests } from '@/lib/queries';
import { CircularProgress, Typography, Table, TableHead, TableRow, TableCell, TableBody, IconButton, Box, Button } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import Link from 'next/link';
import {useEffect, useState} from "react";

export default function LeaveRequestsList() {
    const { data, isLoading, isError, refetch } = useMyLeaveRequests();
    const [showLoading, setShowLoading] = useState(false);

    useEffect(() => {
        setShowLoading(true);
    }, []);

    if (isLoading && showLoading) {
        return <CircularProgress />;
    }

    if (isError) {
        return (
            <Box>
                <Typography color="error" gutterBottom>Failed to load requests.</Typography>
                <Button variant="outlined" onClick={() => refetch()}>Retry</Button>
            </Box>
        );
    }

    if (!data || data.length === 0) {
        return <Typography>No leave requests found.</Typography>;
    }

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="h6">My Leave Requests</Typography>
                <IconButton onClick={() => refetch()}><RefreshIcon /></IconButton>
            </Box>
            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell>Type</TableCell>
                        <TableCell>Start</TableCell>
                        <TableCell>End</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Action</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.map((req) => (
                        <TableRow key={req.id}>
                            <TableCell>{req.leave_type}</TableCell>
                            <TableCell>{req.start_date}</TableCell>
                            <TableCell>{req.end_date}</TableCell>
                            <TableCell>{req.status}</TableCell>
                            <TableCell>
                                <Button
                                    size="small"
                                    component={Link}
                                    href={`/requests/${req.id}`}
                                    variant="outlined"
                                >
                                    View
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Box>
    );
}
