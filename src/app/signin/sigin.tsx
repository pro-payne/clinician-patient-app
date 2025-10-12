import SignInButton from "@/components/SignInButton";

export default function SignIn() {
  return (
    <main className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-semibold">Welcome</h1>
      <p className="text-gray-600 mt-2">Please sign in to continue</p>
      <SignInButton />
    </main>
  );
}
