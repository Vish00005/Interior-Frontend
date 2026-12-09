import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import Icon from "../components/Icon";
import {
  Banner,
  Box,
  Button,
  EmptyState,
  FormField,
  InputControl,
  SelectControl,
  TextareaControl,
  UploadBox,
} from "../components/ui";
import { useAuth } from "../auth";
import { CATS, STATES, citiesOf } from "../data";

const YEARS = Array.from({ length: 47 }, (_, i) => 2026 - i);

export default function ManageListing() {
  const { user } = useAuth();
  const [creating, setCreating] = useState(false);
  const [type, setType] = useState("Company");
  const [state, setState] = useState(user?.state || "Gujarat");
  const [city, setCity] = useState(user?.city || "Nadiad");
  const [cat, setCat] = useState("");
  const [hoursOpen, setHoursOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const isInd = type === "Individual";
  const cities = citiesOf(state);

  const submit = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <DashboardLayout>
      <div>
        <h2 className="text-[1.55rem] m-0 mb-[1.4rem] font-bold">
          Manage Listing
        </h2>
        <Banner variant="info" className="mb-[2rem]">
          To receive inquiries from architects and designers, list your business
          here.
        </Banner>

        <div className="flex items-center gap-[1.2rem] mb-[2rem] pt-[1.2rem] border-t border-[#eef1f4]">
          <label className="font-bold text-[1.05rem]">Listing Type :</label>
          <SelectControl
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="!w-[15rem] !h-[3.2rem] !border-[#8fd7bc] !font-semibold"
          >
            <option>Company</option>
            <option>Individual</option>
          </SelectControl>
        </div>

        {!creating ? (
          <EmptyState
            className="!max-w-none !my-0"
            icon={
              <span className="text-brand text-[2.2rem] font-light leading-none">
                +
              </span>
            }
            title="No Listing Created Yet"
            description="Create your listing and connect to grow your business with Top Interiors' network of professional services."
            action={
              <Button size="lg" onClick={() => setCreating(true)}>
                Create Your Listing
              </Button>
            }
          />
        ) : (
        <form onSubmit={submit}>

          <div className="text-[1.15rem] font-bold my-[1.8rem] mb-[1.3rem] flex items-center gap-[0.6rem]">
            <span className="text-brand">01</span>{" "}
            {isInd ? "Personal Details" : "Company Details"}
          </div>

          {isInd ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.4rem]">
                <FormField label="Full Name" required>
                  <InputControl
                    defaultValue={user?.name || ""}
                    placeholder="Enter your full name"
                  />
                </FormField>
                <FormField label="Working Since">
                  <SelectControl defaultValue="">
                    <option value="" disabled>
                      Select or enter year
                    </option>
                    {YEARS.map((y) => (
                      <option key={y}>{y}</option>
                    ))}
                  </SelectControl>
                </FormField>
              </div>

              <FormField
                label="ID Proof (Aadhaar, PAN, Driving License)"
                required
              >
                <label className="flex items-center justify-between h-[3.6rem] border border-[#e2e8f0] rounded-[0.7rem] px-[1rem] cursor-pointer">
                  <input type="file" accept=".pdf,.jpg,.jpeg,.png" hidden />
                  <span className="text-[#9ca3af] text-[1rem]">
                    Upload Aadhaar, PAN or DL
                  </span>
                  <span className="text-brand font-bold text-[1rem]">
                    Browse
                  </span>
                </label>
                <small className="block text-[0.88rem] text-[#e53935] mt-[0.4rem]">
                  Incorrect or random documents may lead to permanent profile
                  suspension.
                </small>
              </FormField>
            </>
          ) : (
            <>
              <FormField label="Company Name" required>
                <InputControl placeholder="Company name" />
              </FormField>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.4rem]">
                <FormField
                  label="GSTIN"
                  hint={
                    <span className="text-brand font-medium">
                      (Preferred for trust)
                    </span>
                  }
                >
                  <InputControl placeholder="Enter GSTIN (Optional)" />
                </FormField>
                <FormField label="Established Since">
                  <SelectControl defaultValue="">
                    <option value="" disabled>
                      Select or enter year
                    </option>
                    {YEARS.map((y) => (
                      <option key={y}>{y}</option>
                    ))}
                  </SelectControl>
                </FormField>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.4rem]">
                <FormField label="Legal Document (GST, COI, MSME)" required>
                  <label className="flex items-center justify-between h-[3.6rem] border border-[#e2e8f0] rounded-[0.7rem] px-[1rem] cursor-pointer">
                    <input type="file" accept=".pdf,.jpg,.jpeg,.png" hidden />
                    <span className="text-[#9ca3af] text-[1rem]">
                      Upload GST, COI, MSME
                    </span>
                    <span className="text-brand font-bold text-[1rem]">
                      Browse
                    </span>
                  </label>
                  <small className="block text-[0.88rem] text-[#e53935] mt-[0.4rem]">
                    Incorrect or random documents may lead to permanent profile
                    suspension.
                  </small>
                </FormField>
                <FormField
                  label="Parent / Registered Company Name"
                  hint="(Optional)"
                >
                  <InputControl placeholder="Write as per legal document" />
                  <small className="block text-[0.88rem] text-[#6b7280] mt-[0.4rem]">
                    If you have different company name (Write as per legal
                    document)
                  </small>
                </FormField>
              </div>
            </>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.4rem]">
            <FormField
              label={isInd ? "Profile Photo" : "Set Brand Logo"}
              required
            >
              <UploadBox
                accept="image/*"
                title={
                  isInd
                    ? "Click to upload profile photo"
                    : "Click to upload brand logo"
                }
                subtitle="PNG, JPG • Max 5MB"
              />
            </FormField>
            <FormField label="Profile Banner (Best Fit 450x350)" required>
              <UploadBox
                accept="image/*"
                title="Click to upload feature image"
                subtitle="PNG, JPG • Max 5MB"
              />
            </FormField>
          </div>

          <FormField
            label="Image Gallery"
            extra={
              <span className="text-[0.92rem] text-[#6b7280]">
                0 B / 15 MB used
              </span>
            }
          >
            <Box variant="soft" className="p-[1.6rem] text-center">
              <div className="inline-flex items-center gap-[0.5rem] font-bold text-[1.05rem] mb-[0.3rem]">
                <Icon
                  n="lock"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                Upgrade to upload gallery images
              </div>
              <small className="block text-[#6b7280] text-[0.92rem] mb-[1rem]">
                Gallery photos are available for Professional &amp; Premium plan
                vendors.
              </small>
              <Button to="/my-account/upgrade-membership" size="sm">
                Upgrade Plan
              </Button>
            </Box>
          </FormField>

          <FormField
            label={isInd ? "About Yourself" : "About Company"}
            required
          >
            <TextareaControl
              rows="4"
              placeholder={
                isInd
                  ? "Describe your skills, experience, and services"
                  : "Important keyword in about us will help you in ranking"
              }
            />
          </FormField>

          <div className="text-[1.15rem] font-bold my-[2.2rem] mb-[1.3rem] flex items-center gap-[0.6rem]">
            <span className="text-brand">02</span> Contact Info
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.4rem]">
            <FormField label="Contact No." required>
              <InputControl
                defaultValue={user?.mobile?.replace(/^\+91\s*/, "") || ""}
                placeholder="Contact No."
              />
            </FormField>
            <FormField label="Email Address" required>
              <InputControl
                defaultValue={user?.email || ""}
                placeholder="Email Address"
              />
            </FormField>
          </div>

          <FormField label="Address" required>
            <InputControl placeholder="Enter address" />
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.4rem]">
            <FormField label="Area / Locality" required>
              <InputControl placeholder="Enter area or locality" />
            </FormField>
            <FormField label="Zipcode / Postcode" required>
              <InputControl placeholder="Enter zipcode" maxLength={6} />
            </FormField>
          </div>

          <FormField label="Website">
            <InputControl placeholder="https://yourwebsite.com" />
          </FormField>

          <div className="text-[1.15rem] font-bold my-[2.2rem] mb-[1.3rem] flex items-center gap-[0.6rem]">
            <span className="text-brand">03</span> Categories &amp; Tags
          </div>

          <FormField
            label="Category"
            required
            className="md:w-1/2 md:pr-[0.7rem]"
            extra={
              <a
                href="#"
                className="text-brand font-semibold text-[0.95rem]"
                onClick={(e) => e.preventDefault()}
              >
                Request New Category
              </a>
            }
          >
            <SelectControl
              value={cat}
              onChange={(e) => setCat(e.target.value)}
            >
              <option value="" disabled>
                Select Category
              </option>
              {CATS.map(([, n]) => (
                <option key={n}>{n}</option>
              ))}
            </SelectControl>
          </FormField>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.4rem]">
            <FormField label="Brands">
              <InputControl
                readOnly={!cat}
                placeholder="Select category to load brands"
              />
            </FormField>
            <FormField label="Tags" required>
              <InputControl
                readOnly={!cat}
                placeholder="Select category to load tags"
              />
            </FormField>
          </div>

          <div className="my-[1.8rem]">
            <button
              type="button"
              onClick={() => setHoursOpen(!hoursOpen)}
              className="inline-flex items-center gap-[0.6rem] bg-transparent border-0 p-0 text-brand font-bold text-[1.02rem] font-sans cursor-pointer"
            >
              <span>+</span> Add Business Hours &amp; Social Media Profiles
              <span
                className={`inline-block transition-transform duration-150 ${hoursOpen ? "rotate-180" : ""}`}
              >
                ⌄
              </span>
            </button>
            {hoursOpen && (
              <Box variant="soft" className="mt-[1.2rem] p-[1.4rem]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.2rem]">
                  <FormField label="Business Hours" className="mb-0">
                    <InputControl placeholder="e.g. Mon - Sat, 9:30 AM - 7:00 PM" />
                  </FormField>
                  <FormField label="Instagram / LinkedIn URL" className="mb-0">
                    <InputControl placeholder="https://instagram.com/yourhandle" />
                  </FormField>
                </div>
              </Box>
            )}
          </div>

          <div className="flex items-center gap-[1rem] mt-[2rem]">
            <Button
              variant="soft"
              size="lg"
              className="bg-white border border-[#e2e8f0] text-[#334155] hover:bg-[#f8fafc]"
              onClick={() => setCreating(false)}
            >
              Cancel
            </Button>
            <Button type="submit" size="lg">
              Submit Listing
            </Button>
            {saved && (
              <span className="text-brand font-semibold text-[1rem]">
                Listing submitted
              </span>
            )}
          </div>
        </form>
        )}
      </div>
    </DashboardLayout>
  );
}
