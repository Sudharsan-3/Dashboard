import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchPosts = createAsyncThunk(
  "posts/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("http://localhost:3000/data/getAllData");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch data");
    }
  }
);

const initialState = {
  posts: [],
  allPosts: [], // ✅ original copy
  loading: false,
  error: null,
};

const dataSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setFilter: (state, action) => {
      const selected = action.payload;
      if (selected !== "All") {
        state.posts = state.allPosts.filter(
          (post) => Number(post.userId) === Number(selected)
        );
      } else {
        state.posts = state.allPosts;
      }
    },

    setSeach: (state, action) => {
      state.posts = action.payload;
    },

    resetSearch: (state) => {
      state.posts = state.allPosts;
    },

    sorting: (state, action) => {
      if (action.payload === "asc") {
        state.posts = [...state.posts].sort((a, b) =>
          a.title.localeCompare(b.title)
        );
      } else if (action.payload === "desc") {
        state.posts = [...state.posts].sort((a, b) =>
          b.title.localeCompare(a.title)
        );
      }
    },

    // ✅ Add this new reducer
    addPost: (state, action) => {
      // Insert new post at top
      state.posts.unshift(action.payload);
      state.allPosts.unshift(action.payload);
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
        state.allPosts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { setFilter, setSeach, resetSearch, sorting, addPost } =
  dataSlice.actions;
export default dataSlice.reducer;
