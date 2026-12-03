const NotFound = () => (
  <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
    <p className="font-mono text-sm text-primary">404</p>
    <h1 className="mt-2 text-3xl font-semibold tracking-tight">This page doesn't exist.</h1>
    <a href="/" className="mt-6 text-muted-foreground underline underline-offset-4 hover:text-foreground">
      Back to the home page
    </a>
  </main>
);

export default NotFound;
