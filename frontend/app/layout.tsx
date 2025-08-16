'use client';

import { ReactNode } from 'react';
import { ThemeProvider, CssBaseline, Container } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import theme from '@/styles/theme';
import AppBarSession from '@/components/AppBarSession';
import {Toaster} from "react-hot-toast";

const queryClient = new QueryClient();

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
      <html lang="en">
      <body>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <QueryClientProvider client={queryClient}>
          <AppBarSession />
          <Container sx={{ mt: 4 }}>
              {children}
              <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
          </Container>
        </QueryClientProvider>
      </ThemeProvider>
      </body>
      </html>
  );
}
