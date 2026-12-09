import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { AuthLeft, Field, Input, Select } from "../components/Auth";
import { Button } from "../components/ui";
import { STATES, CATS, citiesOf } from "../data";

export default function SignUp() {
  const [state, setState] = useState("");
  return (
    <div className="flex min-h-screen bg-[#f8faf9]">
      <AuthLeft
        title="Top Interiors India"
        text="Join India's largest network of verified vendors and connect with top architects."
      />
      <div className="w-full md:w-1/2 flex items-start justify-center p-[3.2rem_1.5rem] bg-white overflow-y-auto">
        <form
          className="w-[90%] md:w-[37rem] max-w-full"
          onSubmit={(e) => e.preventDefault()}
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
            <Select icon="user">
              <option>Vendor/Supplier</option>
              <option>Architect/Designer</option>
              <option>Customer</option>
            </Select>
          </Field>
          <Field label="Name">
            <Input icon="user" placeholder="Enter full name" />
          </Field>
          <Field label="Category">
            <Select icon="layers" defaultValue="">
              <option value="" disabled>
                Select Category
              </option>
              {CATS.map(([, n]) => (
                <option key={n}>{n}</option>
              ))}
            </Select>
          </Field>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 sm:gap-[1.4rem]">
            <Field label="State">
              <Select
                icon="pin"
                value={state}
                onChange={(e) => setState(e.target.value)}
              >
                <option value="" disabled>
                  Select State
                </option>
                {STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </Select>
            </Field>
            <Field label="City">
              <Select icon="pin" disabled={!state} defaultValue="" key={state}>
                <option value="" disabled>
                  {state ? "Select City" : "Select State First"}
                </option>
                {state &&
                  citiesOf(state).map((c) => <option key={c}>{c}</option>)}
              </Select>
            </Field>
          </div>
          <Field label="Mobile No">
            <Input icon="phone" placeholder="1234567890" />
          </Field>
          <Field label="Email ID">
            <Input icon="mail" type="email" placeholder="admin@gmail.com" />
          </Field>
          <Field label="Password">
            <Input
              icon="lock"
              type="password"
              placeholder="Min. 8 characters"
            />
          </Field>
          <label className="flex items-center gap-[0.6rem] font-normal mt-[2.2rem] mb-[1.6rem] cursor-pointer">
            <input
              type="checkbox"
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
          <Button variant="auth" type="submit">
            Create Account
          </Button>
        </form>
      </div>
    </div>
  );
}
