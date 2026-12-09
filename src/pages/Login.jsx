import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../components/Icon";
import { AuthLeft, Field, Input } from "../components/Auth";
import { Button } from "../components/ui";
import { useAuth } from "../auth";

export default function Login() {
  const [id, setId] = useState("");
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  const { login } = useAuth();
  const go = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const res = login(id, pwd);
    if (res.ok) go("/my-account/profile");
    else setErr(res.error);
  };

  return (
    <div className="flex min-h-screen bg-[#f8faf9]">
      <AuthLeft
        title="Welcome Back"
        text="Log in to manage your vendor profile, view your network, and connect with India's top architects."
      />
      <div className="w-full md:w-1/2 flex items-center justify-center p-[2.5rem_1.5rem] bg-white">
        <form className="w-[90%] md:w-[34rem] max-w-full" onSubmit={submit}>
          <Link
            className="inline-flex items-center gap-[0.6rem] text-brand font-semibold text-[1.05rem] mb-[1.8rem]"
            to="/"
          >
            <Icon n="back" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" /> Back
          </Link>
          <h2 className="text-[2.2rem] font-bold m-0 mb-[0.4rem]">Login</h2>
          <p className="text-[#64748b] text-[1.15rem] m-0 mb-[2.4rem]">
            Welcome back! Please enter your details.
          </p>
          <Field label="Email / Mobile Number">
            <Input
              icon="mail"
              placeholder="Enter email or mobile number"
              value={id}
              onChange={(e) => {
                setId(e.target.value);
                setErr("");
              }}
            />
          </Field>
          <Field label="Password">
            <Input
              icon="lock"
              type="password"
              placeholder="Enter your password"
              value={pwd}
              onChange={(e) => {
                setPwd(e.target.value);
                setErr("");
              }}
            />
          </Field>
          {err && (
            <p className="text-[#dc2626] text-[1.05rem] font-semibold mt-[0.8rem] mb-0">
              {err}
            </p>
          )}
          <div className="flex justify-between items-center my-[1.4rem] mb-[2rem]">
            <label className="flex items-center gap-[0.6rem] font-normal cursor-pointer">
              <input
                type="checkbox"
                className="w-[1.1rem] h-[1.1rem] accent-[#3a7455]"
              />{" "}
              Remember me
            </label>
            <a
              className="text-[#2a6544] font-bold"
              href="#"
              onClick={(e) => e.preventDefault()}
            >
              Forgot password?
            </a>
          </div>
          <Button variant="auth" type="submit">
            Login
          </Button>
          <p className="text-center mt-[3rem] text-[1.15rem]">
            Don&apos;t have an account?{" "}
            <Link className="text-[#2a6544] font-bold" to="/sign-up">
              Create Account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
