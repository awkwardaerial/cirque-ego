import { signIn } from "@/auth";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md space-y-6 text-center">
      <h1 className="text-2xl font-bold">Sign in</h1>
      <p className="text-[var(--muted)]">
        Use your Google account to upload videos and access your class curriculum.
      </p>
      <form
        action={async () => {
          "use server";
          await signIn("google", { redirectTo: "/" });
        }}
      >
        <button
          type="submit"
          className="w-full rounded-lg bg-[var(--accent)] px-5 py-3 font-medium text-white"
        >
          Continue with Google
        </button>
      </form>
    </div>
  );
}
