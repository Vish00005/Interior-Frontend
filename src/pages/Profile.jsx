import { useState } from "react";
import Icon from "../components/Icon";
import DashboardLayout, { SideIcon } from "../components/DashboardLayout";
import {
  Box,
  Button,
  FormField,
  InputControl,
  SelectControl,
} from "../components/ui";
import { useAuth } from "../auth";
import { STATES, citiesOf } from "../data";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [state, setState] = useState(user?.state || "Gujarat");
  const [city, setCity] = useState(user?.city || "Nadiad");
  const [email, setEmail] = useState(user?.email || "");
  const [mobile, setMobile] = useState(user?.mobile || "");
  const [editField, setEditField] = useState(null);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name: name.trim() || user?.name, state, city });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleField = (key) => {
    if (editField === key) {
      updateProfile(key === "email" ? { email } : { mobile });
      setEditField(null);
    } else {
      setEditField(key);
    }
  };

  const cities = citiesOf(state);

  return (
    <DashboardLayout>
      <Box
        variant="panel"
        className="max-w-[52rem] mx-auto px-[1.5rem] py-[2rem] md:px-[3.6rem] md:py-[3.2rem]"
      >
        <div className="text-center mb-[2.4rem]">
          <div className="relative w-[6.6rem] h-[6.6rem] rounded-full bg-brand text-white text-[2.6rem] font-bold grid place-items-center mx-auto mb-[1.2rem]">
            <span>{(user?.name || "V")[0].toUpperCase()}</span>
            <button
              type="button"
              className="absolute -right-[0.2rem] -bottom-[0.1rem] w-[2.2rem] h-[2.2rem] rounded-full bg-brand border-2 border-white grid place-items-center cursor-pointer p-0"
              aria-label="Change photo"
            >
              <Icon
                n="camera"
                width="13"
                height="13"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
              />
            </button>
          </div>
          <h2 className="text-[1.75rem] m-0 mb-[0.35rem] font-bold">
            {user?.name}
          </h2>
          <p className="m-0 text-[#6b7280] text-[1.02rem]">
            Manage your account details and contact preferences
          </p>
        </div>

        <form onSubmit={handleSave}>
          <FormField label="Full Name" required>
            <InputControl
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </FormField>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.4rem]">
            <FormField label="State" required>
              <SelectControl
                value={state}
                onChange={(e) => {
                  const next = e.target.value;
                  setState(next);
                  setCity(citiesOf(next)[0] || "");
                }}
              >
                {STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </SelectControl>
            </FormField>
            <FormField label="City" required>
              <SelectControl
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                {cities.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </SelectControl>
            </FormField>
          </div>

          <div className="flex justify-end items-center gap-[1.2rem] mt-[0.4rem]">
            {saved && (
              <span className="text-brand font-semibold text-[1rem]">
                Profile updated
              </span>
            )}
            <Button type="submit" size="lg">
              Update Profile
            </Button>
          </div>
        </form>

        <div className="mt-[2.8rem] pt-[2rem] border-t border-[#f1f5f9]">
          <FormField label="Email Address">
            <div className="flex gap-[0.9rem] items-center">
              <InputControl
                value={email}
                readOnly={editField !== "email"}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
              />
              <Button
                variant="outline"
                className="h-[3.6rem] px-[1.5rem]"
                onClick={() => toggleField("email")}
              >
                <SideIcon n="edit" />{" "}
                {editField === "email" ? "Save" : "Update"}
              </Button>
            </div>
          </FormField>

          <FormField label="Mobile Number">
            <div className="flex gap-[0.9rem] items-center">
              <InputControl
                value={mobile}
                readOnly={editField !== "mobile"}
                onChange={(e) => setMobile(e.target.value)}
                className="flex-1"
              />
              <Button
                variant="outline"
                className="h-[3.6rem] px-[1.5rem]"
                onClick={() => toggleField("mobile")}
              >
                <SideIcon n="edit" />{" "}
                {editField === "mobile" ? "Save" : "Update"}
              </Button>
            </div>
          </FormField>
        </div>
      </Box>
    </DashboardLayout>
  );
}
