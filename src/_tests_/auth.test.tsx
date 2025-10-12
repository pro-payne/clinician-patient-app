import { act } from "@testing-library/react";
import { useAuthStore } from "../store/useAuthStore";
import { beforeEach, describe, expect, it } from "@jest/globals";

describe("useAuthStore", () => {
  // Reset the store state before each test
  beforeEach(() => {
    useAuthStore.setState(useAuthStore.getInitialState(), true);
  });
  it("should set and clear user correctly", () => {
    const { setUser, clearUser } = useAuthStore.getState();

    act(() => setUser({ uid: "testUser", email: "test@example.com" } as any));
    expect(useAuthStore.getState().user?.email).toBe("test@example.com");

    act(() => clearUser());
    expect(useAuthStore.getState().user).toBeNull();
  });
});
