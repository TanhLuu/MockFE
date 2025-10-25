// src/tests/integration/feature/user/pages/UserManagementPage.integration.test.tsx
import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import UserManagementPage from "../../../../../features/user/pages/UserManagementPage";
import * as useUsersHook from "../../../../../features/user/hooks/useUsers";

// 🧩 Mock useNavigate để tránh lỗi router
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<any>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

// 🧩 Mock các component con
vi.mock("../../../../../features/user/components/UserTable/SearchFilter", () => ({
  default: () => <div data-testid="search-filter">SearchFilterMock</div>,
}));

vi.mock("../../../../../features/user/components/UserTableModern", () => ({
  UserTableModern: ({ users }: any) => (
    <div data-testid="user-table">
      {users.map((u: any) => (
        <div key={u.userId}>
          {u.fullName} - {u.role.roleName}
        </div>
      ))}
    </div>
  ),
}));

vi.mock("../../../../../features/user/components/Pagination", () => ({
  default: () => <div data-testid="pagination">PaginationMock</div>,
}));

describe("UserManagementPage (Integration)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders loading state correctly", () => {
    vi.spyOn(useUsersHook, "useUsers").mockReturnValue({
      users: [],
      loading: true,
      error: null,
      refetch: vi.fn(),
    });

    render(
      <MemoryRouter>
        <UserManagementPage />
      </MemoryRouter>
    );

    expect(screen.getByText("Đang tải...")).toBeInTheDocument();
  });

  it("renders error state correctly", () => {
    vi.spyOn(useUsersHook, "useUsers").mockReturnValue({
      users: [],
      loading: false,
      error: "Lỗi tải dữ liệu",
      refetch: vi.fn(),
    });

    render(
      <MemoryRouter>
        <UserManagementPage />
      </MemoryRouter>
    );

    expect(screen.getByText("❌ Lỗi tải dữ liệu")).toBeInTheDocument();
    expect(
      screen.getByText("Không thể tải người dùng. Vui lòng thử lại.")
    ).toBeInTheDocument();
  });

  it("renders main UI correctly when data is loaded", () => {
    const mockUsers = [
      {
        userId: "1",
        fullName: "Nguyễn Văn A",
        email: "a@gmail.com",
        phoneNumber: "0123456789",
        gender: "Nam",
        age: 28,
        address: "Hà Nội",
        dateOfBirth: "1997-01-01",
        role: { roleName: "Admin" },
      },
      {
        userId: "2",
        fullName: "Trần Thị B",
        email: "b@gmail.com",
        phoneNumber: "0987654321",
        gender: "Nữ",
        age: 25,
        address: "TP.HCM",
        dateOfBirth: "2000-05-12",
        role: { roleName: "User" },
      },
    ];

    vi.spyOn(useUsersHook, "useUsers").mockReturnValue({
      users: mockUsers,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });

    render(
      <MemoryRouter>
        <UserManagementPage />
      </MemoryRouter>
    );

    // ✅ Header
    expect(screen.getByText("Quản lý người dùng")).toBeInTheDocument();
    // ✅ Mock components
    expect(screen.getByTestId("search-filter")).toBeInTheDocument();
    expect(screen.getByTestId("user-table")).toBeInTheDocument();
    expect(screen.getByText("Nguyễn Văn A - Admin")).toBeInTheDocument();
    expect(screen.getByText("Trần Thị B - User")).toBeInTheDocument();
  });
});
