import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

import { fetchMe, login as loginApi, storeTokens } from "../api/auth";
import { useAuth } from "../app/auth";
import { Button } from "../components/Button";
import { loginSchema } from "../lib/validators";

type LoginForm = {
  email: string;
  password: string;
};

export const Login = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginForm) => {
    try {
      const tokens = await loginApi(data.email, data.password);
      storeTokens(tokens);
      const me = await fetchMe();
      signIn(me.data, tokens);
      toast.success(`Welcome back, ${me.data.name}.`);
      navigate("/");
    } catch (error) {
      const message = typeof error === "object" && error && "message" in error ? String(error.message) : "Login failed";
      toast.error(message);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-wide text-ink-400">Welcome</p>
        <h1 className="section-title text-3xl text-ink-900">Sign in to ProofHub</h1>
        <p className="mt-2 text-sm text-ink-500">Lead your team with clarity and real-time momentum.</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="text-xs font-semibold text-ink-500">Work email</label>
          <input
            className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
            type="email"
            placeholder="you@company.com"
            {...register("email")}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <label className="text-xs font-semibold text-ink-500">Password</label>
          <input
            className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
            type="password"
            placeholder="Minimum 8 characters"
            {...register("password")}
          />
          {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
        </div>
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      <p className="text-sm text-ink-500">
        New here? <Link className="font-semibold text-ink-900" to="/register">Create an account</Link>
      </p>
    </div>
  );
};
