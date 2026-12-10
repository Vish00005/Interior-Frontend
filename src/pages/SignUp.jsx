import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../components/Icon";
import { AuthLeft, Field, Input, Select } from "../components/Auth";
import { Button } from "../components/ui";
import { useAuth } from "../auth";
import { STATES, CATS, citiesOf } from "../data";

export default function SignUp() {
  const { signup } = useAuth();
  const go = useNavigate();
  const [form, setForm] = useState({
    role: "Vendor/Supplier",
    name: "",
    category: "",
    state: "",
    city: "",
    mobile: "",
    email: "",
    password: "",
    agree: false,
  });
  const [errs, setErrs] = useState({});

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v, ...(k === "state" ? { city: "" } : {}) }));
    setErrs((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    const digits = form.mobile.replace(/\D/g, "");
    if (form.name.trim().length < 2) e.name = "Enter your full name (min 2 chars).";
    if (!form.category) e.category = "Please select a category.";
    if (!form.state) e.state = "Please select a state.";
    if (!form.city) e.city = "Please select a city.";
    if (!/^\d{10}$/.test(digits)) e.mobile = "Enter a valid 10-digit mobile number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Enter a valid email address.";
    if (form.password.length < 8)
      e.password = "Password must be at least 8 characters.";
    if (!form.agree) e.agree = "Please accept the Terms & Privacy Policy.";
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) return setErrs(e);
    signup(form);
    go("/my-account/profile");
  };

  return (
    <div className="flex min-h-screen bg-[#f8faf9]">
      <AuthLeft
        title="Top Interiors India"
        text="Join India's largest network of verified vendors and connect with top architects."
      />
      <div className="w-full md:w-1/2 flex items-start justify-center p-[3.2rem_1.5rem] bg-white overflow-y-auto">
        <form
          className="w-[90%] md:w-[37rem] max-w-full"
          onSubmit={submit}
          noValidate
        >
          <Link
            className="inline-flex items-center gap-[0.6rem] text-brand font-semibold text-[1.05rem] mb-[1.8rem]"
            to="/"
          >
            <Icon n="back" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" /> Back
          </Link>
          <h2 className="text-[2.2rem] font-bold m-0 mb-[0.4rem]">
            Create Account
          </h2>
          <p className="text-[#64748b] text-[1.15rem] m-0 mb-[2.4rem]">
            Please fill in all details to get started.
          </p>
          <Field label="Sign-up as">
            <Select
              icon="user"
              value={form.role}
              onChange={(e) => set("role", e.target.value)}
            >
              <option>Vendor/Supplier</option>
              <option>Architect/Designer</option>
              <option>Customer</option>
            </Select>
          </Field>
          <Field label="Name" error={errs.name}>
            <Input
              icon="user"
              placeholder="Enter full name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
            />
          </Field>
          <Field label="Category" error={errs.category}>
            <Select
              icon="layers"
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
            >
              <option value="" disabled>
                Select Category
              </option>
              {CATS.map(([, n]) => (
                <option key={n}>{n}</option>
              ))}
            </Select>
          </Field>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 sm:gap-[1.4rem]">
            <Field label="State" error={errs.state}>
              <Select
                icon="pin"
                value={form.state}
                onChange={(e) => set("state", e.target.value)}
              >
                <option value="" disabled>
                  Select State
                </option>
                {STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </Select>
            </Field>
            <Field label="City" error={errs.city}>
              <Select
                icon="pin"
                disabled={!form.state}
                value={form.city}
                onChange={(e) => set("city", e.target.value)}
              >
                <option value="" disabled>
                  {form.state ? "Select City" : "Select State First"}
                </option>
                {form.state &&
                  citiesOf(form.state).map((c) => <option key={c}>{c}</option>)}
              </Select>
            </Field>
          </div>
          <Field label="Mobile No" error={errs.mobile}>
            <Input
              icon="phone"
              type="tel"
              maxLength={10}
              placeholder="1234567890"
              value={form.mobile}
              onChange={(e) =>
                set("mobile", e.target.value.replace(/\D/g, ""))
              }
            />
          </Field>
          <Field label="Email ID" error={errs.email}>
            <Input
              icon="mail"
              type="email"
              placeholder="admin@gmail.com"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </Field>
          <Field label="Password" error={errs.password}>
            <Input
              icon="lock"
              type="password"
              placeholder="Min. 8 characters"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
            />
          </Field>
          <div className="mt-[2.2rem] mb-[1.6rem]">
            <label className="flex items-center gap-[0.6rem] font-normal cursor-pointer">
              <input
                type="checkbox"
                checked={form.agree}
                onChange={(e) => set("agree", e.target.checked)}
                className="w-[1.1rem] h-[1.1rem] accent-[#3a7455]"
              />{" "}
              I agree to the{" "}
              <a
                className="text-[#2a6544] font-bold"
                href="#"
                onClick={(e) => e.preventDefault()}
              >
                Terms &amp; Conditions
              </a>{" "}
              and{" "}
              <a
                className="text-[#2a6544] font-bold"
                href="#"
                onClick={(e) => e.preventDefault()}
              >
                Privacy Policy
              </a>
            </label>
            {errs.agree && (
              <p className="text-[#d92d20] text-[0.9rem] font-medium mt-[0.35rem] mb-0">
                {errs.agree}
              </p>
            )}
          </div>
          <Button variant="auth" type="submit">
            Create Account
          </Button>
        </form>
      </div>
    </div>
  );
}
