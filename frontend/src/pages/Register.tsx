import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

import { fetchMe, login as loginApi, register as registerApi, storeTokens } from "../api/auth";
import { useAuth } from "../app/auth";
import { Button } from "../components/Button";
import { registerSchema } from "../lib/validators";

type RegisterForm = {
  name: string;
  email: string;
  username: string;
  password: string;
};

export const Register = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterForm) => {
    try {
      await registerApi({
        name: data.name,
        email: data.email,
        username: data.username,
        password: data.password,
      });
      const tokens = await loginApi(data.email, data.password);
      storeTokens(tokens);
      const me = await fetchMe();
      signIn(me.data, tokens);
      toast.success("Workspace created.");
      navigate("/");
    } catch (error) {
      const message = typeof error === "object" && error && "message" in error ? String(error.message) : "Signup failed";
      toast.error(message);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-wide text-ink-400">Launchpad</p>
        <h1 className="section-title text-3xl text-ink-900">Create your workspace</h1>
        <p className="mt-2 text-sm text-ink-500">Bring your team together with structured delivery flows.</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="text-xs font-semibold text-ink-500">Full name</label>
          <input
            className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
            type="text"
            placeholder="Jordan Lee"
            {...register("name")}
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <label className="text-xs font-semibold text-ink-500">Username</label>
          <input
            className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
            type="text"
            placeholder="ava.solis"
            {...register("username")}
          />
          {errors.username && <p className="mt-1 text-xs text-red-600">{errors.username.message}</p>}
        </div>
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
          {isSubmitting ? "Creating..." : "Create workspace"}
        </Button>
      </form>

      <p className="text-sm text-ink-500">
        Already have an account? <Link className="font-semibold text-ink-900" to="/login">Sign in</Link>
      </p>
    </div>
  );
};
