import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  sidebarCollapsed: boolean;
  sidebarOpen: boolean; // mobile
  aiPanelOpen: boolean;
  theme: 'dark' | 'light';
  isEditMode: boolean; // CMS edit mode
}

const initialState: UiState = {
  sidebarCollapsed: false,
  sidebarOpen: false,
  aiPanelOpen: false,
  theme: 'dark',
  isEditMode: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    toggleAiPanel: (state) => {
      state.aiPanelOpen = !state.aiPanelOpen;
    },
    setAiPanelOpen: (state, action: PayloadAction<boolean>) => {
      state.aiPanelOpen = action.payload;
    },
    setTheme: (state, action: PayloadAction<'dark' | 'light'>) => {
      state.theme = action.payload;
      document.documentElement.setAttribute('data-theme', action.payload);
    },
    toggleEditMode: (state) => {
      state.isEditMode = !state.isEditMode;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  toggleAiPanel,
  setAiPanelOpen,
  setTheme,
  toggleEditMode,
} = uiSlice.actions;
export default uiSlice.reducer;
