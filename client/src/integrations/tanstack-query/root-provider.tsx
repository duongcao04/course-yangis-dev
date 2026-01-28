import { HeroUIProvider, ToastProvider } from '@heroui/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from 'next-themes'

export function getContext() {
  const queryClient = new QueryClient()
  return {
    queryClient,
  }
}

export function Provider({
  children,
  queryClient,
}: {
  children: React.ReactNode
  queryClient: QueryClient
}) {
  return (
    <HeroUIProvider>
      <QueryClientProvider client={queryClient}>
        <ToastProvider />
        <ThemeProvider>{children}</ThemeProvider>
      </QueryClientProvider>
    </HeroUIProvider>
  )
}
