import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import Icon from "../components/Icon";
import {
  Badge,
  Box,
  Button,
  EmptyState,
  SelectControl,
} from "../components/ui";
import { CATS, STATES, citiesOf } from "../data";

export default function Favorites() {
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [cat, setCat] = useState("");
  const cities = state ? citiesOf(state) : [];

  return (
    <DashboardLayout>
      <div className="flex justify-between items-start flex-wrap gap-[1rem] mb-[1.8rem]">
        <div>
          <div className="flex items-center gap-[0.8rem] mb-[0.25rem]">
            <h2 className="text-[1.55rem] m-0 font-bold">My Favorites</h2>
            <Badge className="bg-[#fef2f2] text-[#e11d48] rounded-full px-[0.8rem]">
              0 Listings
            </Badge>
          </div>
          <p className="m-0 text-[#6b7280] text-[0.98rem]">
            Listings and vendors you have bookmarked for quick access.
          </p>
        </div>
        <Button to="/vendors" variant="outline" size="sm">
          Browse More
        </Button>
      </div>

      <Box
        variant="bar"
        className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-[1rem] items-center mb-[2rem]"
      >
        <SelectControl
          value={state}
          onChange={(e) => {
            setState(e.target.value);
            setCity("");
          }}
          className="!h-[3.2rem] !text-[0.95rem]"
        >
          <option value="">State</option>
          {STATES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </SelectControl>
        <SelectControl
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="!h-[3.2rem] !text-[0.95rem]"
        >
          <option value="">City</option>
          {cities.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </SelectControl>
        <SelectControl
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          className="!h-[3.2rem] !text-[0.95rem]"
        >
          <option value="">Category</option>
          {CATS.map(([, n]) => (
            <option key={n}>{n}</option>
          ))}
        </SelectControl>
        <Button className="h-[3.2rem]">
          <Icon
            n="search"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          Search
        </Button>
      </Box>

      <EmptyState
        className="!max-w-none !my-0"
        icon={
          <Icon
            n="heart"
            width="24"
            height="24"
            fill="none"
            stroke="#e11d48"
            strokeWidth="1.9"
          />
        }
        title="No Favorites Saved Yet"
        description="Explore verified vendors and interior designers, and click the heart icon on any listing to bookmark it here for quick reference."
        action={
          <Button to="/vendors" size="lg">
            <Icon
              n="search"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            Discover Vendors
          </Button>
        }
      />
    </DashboardLayout>
  );
}
