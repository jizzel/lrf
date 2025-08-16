import LeaveForm from '@/components/forms/LeaveForm';
import { Typography, Box } from '@mui/material';

export default function NewRequestPage() {
    return (
        <Box>
            <Typography variant="h5" sx={{ mb: 2 }}>
                Create Leave Request
            </Typography>
            <LeaveForm />
        </Box>
    );
}
