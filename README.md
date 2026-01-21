# 🧠 Project 3 --- Safe Fetch with Cleanup (React)

## 📌 Overview

This project demonstrates how to safely perform asynchronous data
fetching in React using `useEffect`, while preventing memory leaks and
invalid state updates when a component unmounts.

It focuses on **real-world async safety**, including: - Proper cleanup -
AbortController usage - React Strict Mode behavior - Defensive state
updates

------------------------------------------------------------------------

## 🎯 Learning Objectives

By building this project, you learn how to:

-   Fetch data using `async/await`
-   Handle loading and error states correctly
-   Prevent state updates after component unmount
-   Use `AbortController` to cancel in-flight requests
-   Write **production-safe `useEffect` logic**
-   Understand why `finally` can be dangerous in React async effects

------------------------------------------------------------------------

## 🛠️ Technologies Used

-   React
-   JavaScript (ES6+)
-   Fetch API
-   AbortController

------------------------------------------------------------------------

## 📂 Project Structure

    src/
    ├── App.jsx
    ├── components/
    │   └── FetchData.jsx

------------------------------------------------------------------------

## 🚀 How It Works

1.  When the `FetchData` component **mounts**:
    -   A fetch request is started
    -   A loading state is shown
2.  If the fetch **succeeds**:
    -   Data is stored in state
    -   Loading stops
    -   Data is rendered
3.  If the component **unmounts before fetch completes**:
    -   The fetch request is aborted using `AbortController`
    -   No state updates occur after unmount
    -   No React warnings or memory leaks happen

------------------------------------------------------------------------

## 🔐 Key Safety Pattern Used

``` js
const controller = new AbortController();
const signal = controller.signal;

fetch(url, { signal });
```

Cleanup:

``` js
return () => {
  controller.abort();
};
```

Abort handling:

``` js
catch (err) {
  if (err.name === "AbortError") return;
  setError(err.message);
}
```

------------------------------------------------------------------------

## ⚠️ Important Notes

-   `setLoading(false)` is **not placed in `finally`**
    -   `finally` runs even when a fetch is aborted
    -   This can cause invalid UI states in React Strict Mode
-   State updates are **explicitly guarded**
-   Initial state shapes are correct (arrays start as `[]`)

------------------------------------------------------------------------

## 🧪 How to Test Cleanup

1.  Load the app
2.  Immediately unmount the `FetchData` component
3.  Observe:
    -   `"Fetch aborted"` in console
    -   No React warnings
    -   No infinite loading
    -   No state update errors

------------------------------------------------------------------------

## 📈 Skills Demonstrated

-   Intermediate React Hooks usage
-   Async lifecycle awareness
-   Component mount/unmount safety
-   Defensive programming patterns
-   Real-world backend-ready React logic

------------------------------------------------------------------------

## ✅ Status

✔️ Complete\
✔️ Production-safe\
✔️ Ready for dynamic fetch patterns and Next.js

------------------------------------------------------------------------

## 🔜 Next Steps

-   Refetch data when dependencies change
-   Add query parameters / pagination
-   Integrate backend APIs
-   Move to Next.js data fetching patterns
