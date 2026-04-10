import Link from "next/link";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form className="glass w-full max-w-md space-y-4 rounded-3xl p-8">
        <h1 className="text-2xl font-semibold">Welcome back</h1>
        <input className="w-full rounded-xl border border-white/10 bg-black/20 p-3" type="email" placeholder="Email" />
        <input className="w-full rounded-xl border border-white/10 bg-black/20 p-3" type="password" placeholder="Password" />
        <button className="w-full rounded-xl bg-primary py-3 font-medium text-black">Sign in</button>
        <p className="text-sm text-muted">No account? <Link className="text-accent" href="/sign-up">Create one</Link></p>
      </form>
    </main>
  );
}
