import LeaveRequestsList from '@/components/LeaveRequestsList';
import { Box, Button } from '@mui/material';
import Link from 'next/link';

export default function RequestsPage() {
    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                <Button variant="contained" component={Link} href="/requests/new">
                    New Request
                </Button>
            </Box>
            <LeaveRequestsList />
        </Box>
    );
}
