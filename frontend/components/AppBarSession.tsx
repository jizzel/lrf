'use client';

import {
    AppBar,
    Toolbar,
    TextField,
    Switch,
    Typography,
    Box,
    Button,
    FormControlLabel,
    Divider,
    useTheme,
    alpha
} from '@mui/material';
import { useEffect, useState } from 'react';
import { getEmployeeId, setEmployeeId, isAdmin, setAdmin } from '@/lib/session';
import Link from 'next/link';

export default function AppBarSession() {
    const [employee, setEmployee] = useState('');
    const [admin, setAdminState] = useState(false);
    const theme = useTheme();

    useEffect(() => {
        const emp = getEmployeeId();
        const adm = isAdmin();
        if (emp) setEmployee(emp);
        setAdminState(adm);
    }, []);

    const handleEmpChange = (val: string) => {
        setEmployee(val);
        setEmployeeId(val);
    };

    const handleAdminChange = (val: boolean) => {
        setAdminState(val);
        setAdmin(val);
    };

    return (
        <AppBar position="static" elevation={1}>
            <Toolbar sx={{ gap: 2 }}>
                {/* Logo/Title */}
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    <Button
                        component={Link}
                        href="/"
                        sx={{
                            color: 'inherit',
                            textTransform: 'none',
                            fontSize: 'inherit',
                            fontWeight: 'inherit',
                            p: 0,
                            minWidth: 'auto',
                            '&:hover': {
                                backgroundColor: 'transparent',
                                textDecoration: 'underline'
                            }
                        }}
                    >
                        Leave Request App
                    </Button>
                </Typography>

                {/* Navigation Buttons */}
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                        component={Link}
                        href="/requests"
                        variant="outlined"
                        size="small"
                        sx={{
                            color: 'white',
                            borderColor: alpha(theme.palette.common.white, 0.3),
                            '&:hover': {
                                borderColor: 'white',
                                backgroundColor: alpha(theme.palette.common.white, 0.1)
                            }
                        }}
                    >
                        All Requests
                    </Button>
                    <Button
                        component={Link}
                        href="/requests/new"
                        variant="contained"
                        size="small"
                        sx={{
                            backgroundColor: 'white',
                            color: theme.palette.primary.main,
                            '&:hover': {
                                backgroundColor: alpha(theme.palette.common.white, 0.9)
                            }
                        }}
                    >
                        New Request
                    </Button>
                </Box>

                {/* Session Controls */}
                <Divider
                    orientation="vertical"
                    flexItem
                    sx={{
                        borderColor: alpha(theme.palette.common.white, 0.3),
                        mx: 1
                    }}
                />

                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <TextField
                        label="Employee ID"
                        value={employee}
                        size="small"
                        onChange={(e) => handleEmpChange(e.target.value)}
                        sx={{
                            minWidth: 120,
                            '& .MuiInputLabel-root': {
                                color: alpha(theme.palette.common.white, 0.7),
                                '&.Mui-focused': { color: 'white' }
                            },
                            '& .MuiOutlinedInput-root': {
                                color: 'white',
                                '& fieldset': {
                                    borderColor: alpha(theme.palette.common.white, 0.3)
                                },
                                '&:hover fieldset': {
                                    borderColor: alpha(theme.palette.common.white, 0.5)
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: 'white'
                                }
                            }
                        }}
                    />

                    <FormControlLabel
                        control={
                            <Switch
                                checked={admin}
                                onChange={(e) => handleAdminChange(e.target.checked)}
                                sx={{
                                    '& .MuiSwitch-switchBase.Mui-checked': {
                                        color: 'white',
                                        '& + .MuiSwitch-track': {
                                            backgroundColor: alpha(theme.palette.common.white, 0.5)
                                        }
                                    }
                                }}
                            />
                        }
                        label={
                            <Typography variant="body2" color="white">
                                Admin
                            </Typography>
                        }
                        sx={{ margin: 0 }}
                    />
                </Box>
            </Toolbar>
        </AppBar>
    );
}
