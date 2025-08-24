import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import axios from "axios";
import type { Camper, CampersResponse, FiltersState } from "../types/camper";

const API_BASE = "https://66b1f8e71ca8ad33d4f5f63e.mockapi.io";

interface CampersState {
  items: Camper[];
  total: number;
  currentCamper: Camper | null;
  loading: boolean;
  error: string | null;
}

const initialState: CampersState = {
  items: [],
  total: 0,
  currentCamper: null,
  loading: false,
  error: null,
};

export const fetchCampers = createAsyncThunk<
  CampersResponse,
  { page: number; limit: number; filters: FiltersState }
>("campers/fetchCampers", async ({ page, limit, filters }) => {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });
  if (filters.location) params.append("location", filters.location);
  if (filters.form) params.append("form", filters.form);
  Object.entries(filters.features).forEach(([key, value]) => {
    if (value) params.append(key, "true");
  });
  const response = await axios.get<{
    items: Camper[];
    total: number;
  }>(`${API_BASE}/campers?${params.toString()}`);
  const total =
    Number(response.headers["x-total-count"]) || response.data.total;
  return { items: response.data.items, total };
});

export const fetchCamperById = createAsyncThunk<Camper, string>(
  "campers/fetchCamperById",
  async (id) => {
    const response = await axios.get<Camper>(`${API_BASE}/campers/${id}`);
    return response.data;
  }
);

const campersSlice = createSlice({
  name: "campers",
  initialState,
  reducers: {
    resetCampers: (state) => {
      state.items = [];
      state.total = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCampers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchCampers.fulfilled,
        (state, action: PayloadAction<CampersResponse>) => {
          state.loading = false;
          const { items, total } = action.payload;
          if (action.meta.arg.page === 1) {
            state.items = items;
          } else {
            state.items = [...state.items, ...items];
          }
          state.total = total;
        }
      )
      .addCase(fetchCampers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch campers";
        state.items = [];
      })
      .addCase(fetchCamperById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCamperById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentCamper = action.payload;
      })
      .addCase(fetchCamperById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch camper";
      });
  },
});

export const { resetCampers } = campersSlice.actions;
export default campersSlice.reducer;
