export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 animate-slideLeft">

        <div className="flex justify-center mb-6">
          <img
            src="/logo-1.png"
            alt="LunoHope"
            className="h-16 w-auto"
          />
        </div>

        <h1 className="text-3xl font-bold text-center text-[#0F172A]">
          Forgot Password?
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Enter your email and we'll send you a password reset link.
        </p>

        <form className="mt-8 space-y-5">

          <div>
            <label className="block text-sm font-medium mb-2 text-[#0F172A]">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 text-[#0F172A] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02]"
          >
            Send Reset Link
          </button>

          <p className="text-center text-gray-600">
            Remember your password?{" "}
            <a
              href="/login"
              className="text-blue-600 font-medium hover:underline"
            >
              Back to Login
            </a>
          </p>

        </form>

      </div>

    </main>
  );
}