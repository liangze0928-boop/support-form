import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { SupportRequestFormData } from "./schema";

interface FormState {
  lastSubmission: SupportRequestFormData | null;
}

const initialState: FormState = { lastSubmission: null };

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    saveForm(state, action: PayloadAction<SupportRequestFormData>) {
      state.lastSubmission = action.payload;
    },
    clearForm(state) {
      state.lastSubmission = null;
    },
  },
});

export const { saveForm, clearForm } = formSlice.actions;
export default formSlice.reducer;
