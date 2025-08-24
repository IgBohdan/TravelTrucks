import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { FiltersState } from "../types/camper";

const initialState: FiltersState = {
  location: "",
  form: "",
  features: {
    AC: false,
    bathroom: false,
    kitchen: false,
    TV: false,
    radio: false,
    refrigerator: false,
    microwave: false,
    gas: false,
    water: false,
  },
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setLocation: (state, action: PayloadAction<string>) => {
      state.location = action.payload;
    },
    setForm: (state, action: PayloadAction<string>) => {
      state.form = action.payload;
    },
    toggleFeature: (
      state,
      action: PayloadAction<keyof FiltersState["features"]>
    ) => {
      state.features[action.payload] = !state.features[action.payload];
    },
    resetFilters: () => initialState,
  },
});

export const { setLocation, setForm, toggleFeature, resetFilters } =
  filtersSlice.actions;
export default filtersSlice.reducer;
