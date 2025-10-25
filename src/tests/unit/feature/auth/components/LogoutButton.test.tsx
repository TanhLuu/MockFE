import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import "@testing-library/jest-dom";
import LogoutButton from "../../../../../features/auth/components/LogoutButton";
import * as useLogoutHook from "../../../../../features/auth/hooks/useLogout";

describe("LogoutButton (FULL 100% coverage)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("renders correctly when expanded", () => {
    vi.spyOn(useLogoutHook, "useLogout").mockReturnValue({
      logout: vi.fn(),
      loading: false,
    });

    render(<LogoutButton expanded={true} />);
    expect(screen.getByText("Logout")).toBeInTheDocument();
  });

  it("renders correctly when collapsed", () => {
    vi.spyOn(useLogoutHook, "useLogout").mockReturnValue({
      logout: vi.fn(),
      loading: false,
    });

    render(<LogoutButton expanded={false} />);
    expect(screen.queryByText("Logout")).not.toBeInTheDocument();
  });

  it("calls logout with refreshToken from localStorage", async () => {
    const mockLogout = vi.fn().mockResolvedValueOnce({});
    vi.spyOn(useLogoutHook, "useLogout").mockReturnValue({
      logout: mockLogout,
      loading: false,
    });

    localStorage.setItem("refreshToken", "mockToken");
    render(<LogoutButton expanded={true} />);

    fireEvent.click(screen.getByLabelText("logout-button"));

    await waitFor(() =>
      expect(mockLogout).toHaveBeenCalledWith({ refreshToken: "mockToken" })
    );
  });

  it("handles missing refreshToken gracefully", async () => {
    const mockLogout = vi.fn().mockResolvedValueOnce({});
    vi.spyOn(useLogoutHook, "useLogout").mockReturnValue({
      logout: mockLogout,
      loading: false,
    });

    render(<LogoutButton expanded={true} />);
    fireEvent.click(screen.getByLabelText("logout-button"));

    await waitFor(() =>
      expect(mockLogout).toHaveBeenCalledWith({ refreshToken: "" })
    );
  });

  it("handles logout error safely (no console.error expected)", async () => {
    const mockLogout = vi.fn().mockRejectedValueOnce(new Error("Network error"));
    vi.spyOn(useLogoutHook, "useLogout").mockReturnValue({
      logout: mockLogout,
      loading: false,
    });

    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<LogoutButton expanded={true} />);
    fireEvent.click(screen.getByLabelText("logout-button"));

    await waitFor(() => expect(mockLogout).toHaveBeenCalled());
    expect(spy).not.toHaveBeenCalled(); // ✅ Component không log lỗi
    spy.mockRestore();
  });

  it("disables button when loading and prevents click", async () => {
    const mockLogout = vi.fn();
    vi.spyOn(useLogoutHook, "useLogout").mockReturnValue({
      logout: mockLogout,
      loading: true,
    });

    render(<LogoutButton expanded={true} />);
    const button = screen.getByLabelText("logout-button");
    expect(button).toBeDisabled();

    fireEvent.click(button);
    expect(mockLogout).not.toHaveBeenCalled();
  });

  it("renders correctly when collapsed and not loading", () => {
    vi.spyOn(useLogoutHook, "useLogout").mockReturnValue({
      logout: vi.fn(),
      loading: false,
    });

    render(<LogoutButton expanded={false} />);
    expect(screen.getByLabelText("logout-button")).toBeInTheDocument();
  });

  it("renders even if useLogout returns undefined (fallback)", () => {
    vi.spyOn(useLogoutHook, "useLogout").mockReturnValue(undefined as any);

    render(<LogoutButton expanded={true} />);
    expect(screen.getByLabelText("logout-button")).toBeInTheDocument();
  });

  it("covers internal renderButton() function", () => {
    vi.spyOn(useLogoutHook, "useLogout").mockReturnValue({
      logout: vi.fn(),
      loading: false,
    });

    render(<LogoutButton expanded={true} />);
    const button = screen.getByLabelText("logout-button");
    expect(button).toBeInTheDocument();
  });
});
