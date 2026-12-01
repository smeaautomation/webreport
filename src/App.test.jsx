import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App.jsx";

describe("project web dashboard", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    window.location.hash = "#/board";
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  async function openAuthenticatedEditor(user) {
    await user.click(screen.getByRole("button", { name: "Edit Dashboard" }));
    await user.type(screen.getByRole("textbox", { name: "Username" }), "smea");
    await user.type(screen.getByLabelText("Password"), "smea2026");
    await user.click(screen.getByRole("button", { name: "Masuk ke Editor" }));
  }

  it("renders the approved Internal board summary and product list", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "Dashboard Project Web" })).toBeInTheDocument();
    expect(screen.getByText("1 produk siap digunakan, 8 masih dalam pengembangan")).toBeInTheDocument();

    const activeMetric = screen.getByText("Produk Aktif").closest("[data-metric-card]");
    expect(within(activeMetric).getByText("9")).toBeInTheDocument();
    expect(screen.getByRole("row", { name: /Mobil Comprehensive 100% Live/i })).toBeInTheDocument();
  });

  it("switches the whole dashboard to another purchase channel", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /Eksternal, 8 produk/i }));

    expect(screen.getByText("1 produk siap digunakan, 7 masih dalam pengembangan")).toBeInTheDocument();
    expect(screen.getByRole("row", { name: /Mobil TLO 100% Live/i })).toBeInTheDocument();
    expect(screen.queryByText("Mobil Comprehensive")).not.toBeInTheDocument();
  });

  it("gives each purchase channel its own color identity and icon contract", () => {
    render(<App />);

    expect(screen.getByRole("button", { name: /Internal, 9 produk/i })).toHaveAttribute("data-channel-tone", "green");
    expect(screen.getByRole("button", { name: /Internal, 9 produk/i })).toHaveAttribute("data-channel-icon", "employee-badge");
    expect(screen.getByRole("button", { name: /Eksternal, 8 produk/i })).toHaveAttribute("data-channel-tone", "blue");
    expect(screen.getByRole("button", { name: /Eksternal, 8 produk/i })).toHaveAttribute("data-channel-icon", "end-user");
    expect(screen.getByRole("button", { name: /Rekanan, 1 produk/i })).toHaveAttribute("data-channel-tone", "orange");
    expect(screen.getByRole("button", { name: /Rekanan, 1 produk/i })).toHaveAttribute("data-channel-icon", "handshake");
  });

  it("requires the supplied credentials before exposing the dashboard editor", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Edit Dashboard" }));
    expect(screen.getByRole("heading", { name: "Login Edit Dashboard" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Edit Dashboard Internal" })).not.toBeInTheDocument();

    await user.type(screen.getByRole("textbox", { name: "Username" }), "salah");
    await user.type(screen.getByLabelText("Password"), "salah");
    await user.click(screen.getByRole("button", { name: "Masuk ke Editor" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Username atau password salah");
    expect(screen.queryByRole("heading", { name: "Edit Dashboard Internal" })).not.toBeInTheDocument();

    await user.clear(screen.getByRole("textbox", { name: "Username" }));
    await user.type(screen.getByRole("textbox", { name: "Username" }), "smea");
    await user.clear(screen.getByLabelText("Password"));
    await user.type(screen.getByLabelText("Password"), "smea2026");
    await user.click(screen.getByRole("button", { name: "Masuk ke Editor" }));

    expect(screen.getByRole("heading", { name: "Edit Dashboard Internal" })).toBeInTheDocument();
  });

  it("guards a direct edit URL when the browser session is not authenticated", () => {
    window.location.hash = "#/edit";
    render(<App />);

    expect(screen.getByRole("heading", { name: "Login Edit Dashboard" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Edit Dashboard Internal" })).not.toBeInTheDocument();
  });

  it("keeps the login focused on one form without the promotional side panel", async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await user.click(screen.getByRole("button", { name: "Edit Dashboard" }));

    expect(screen.getByRole("heading", { name: "Login Edit Dashboard" })).toBeInTheDocument();
    expect(screen.queryByText("Akses editor dashboard dengan aman.")).not.toBeInTheDocument();
    expect(container.querySelector(".login-aside")).not.toBeInTheDocument();
  });

  it("keeps the editor unlocked for the current browser session", async () => {
    const user = userEvent.setup();
    const firstRender = render(<App />);
    await openAuthenticatedEditor(user);

    firstRender.unmount();
    window.location.hash = "#/edit";
    render(<App />);

    expect(screen.getByRole("heading", { name: "Edit Dashboard Internal" })).toBeInTheDocument();
  });

  it("navigates between Board, Detail Produk, and Report views", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Detail Produk" }));
    expect(screen.getByRole("heading", { name: "Detail Produk Internal" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Life Guard" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Report" }));
    expect(screen.getByRole("heading", { name: "Laporan Progress" })).toBeInTheDocument();
    expect(screen.getByText("Minggu 16–22 November 2026")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Board" }));
    expect(screen.getByRole("heading", { name: "Kondisi Produk" })).toBeInTheDocument();
  });

  it("saves summary and product edits, then reloads them from storage", async () => {
    const user = userEvent.setup();
    const firstRender = render(<App />);

    await openAuthenticatedEditor(user);
    expect(screen.getByRole("heading", { name: "Edit Dashboard Internal" })).toBeInTheDocument();

    const overallProgress = screen.getByRole("spinbutton", { name: "Progress keseluruhan" });
    await user.clear(overallProgress);
    await user.type(overallProgress, "73");

    await user.click(screen.getByRole("button", { name: "Produk" }));
    await user.selectOptions(screen.getByRole("combobox", { name: "Pilih produk" }), "life-guard");
    const productProgress = screen.getByRole("spinbutton", { name: "Progress produk" });
    await user.clear(productProgress);
    await user.type(productProgress, "72");

    await user.click(screen.getByRole("button", { name: "Simpan Perubahan" }));
    expect(screen.getByRole("img", { name: "Progress keseluruhan 73%" })).toBeInTheDocument();
    expect(screen.getByRole("row", { name: /Life Guard 72% Testing/i })).toBeInTheDocument();

    firstRender.unmount();
    render(<App />);
    expect(screen.getByRole("img", { name: "Progress keseluruhan 73%" })).toBeInTheDocument();
  });

  it("cancels an edit without mutating saved dashboard data", async () => {
    const user = userEvent.setup();
    render(<App />);

    await openAuthenticatedEditor(user);
    const headline = screen.getByRole("textbox", { name: "Headline ringkasan" });
    await user.clear(headline);
    await user.type(headline, "Headline sementara");
    await user.click(screen.getByRole("button", { name: "Batal" }));

    expect(screen.getByText("1 produk siap digunakan, 8 masih dalam pengembangan")).toBeInTheDocument();
    expect(screen.queryByText("Headline sementara")).not.toBeInTheDocument();
  });

  it("keeps a non-first product selected while its fields are edited", async () => {
    const user = userEvent.setup();
    render(<App />);

    await openAuthenticatedEditor(user);
    await user.click(screen.getByRole("button", { name: "Produk" }));
    const picker = screen.getByRole("combobox", { name: "Pilih produk" });
    await user.selectOptions(picker, "trip-guard");

    const progress = screen.getByRole("spinbutton", { name: "Progress produk" });
    await user.clear(progress);
    await user.type(progress, "65");

    expect(picker).toHaveValue("trip-guard");
    expect(progress).toHaveValue(65);
  });

  it("resets manually edited data to the seeded defaults", async () => {
    const user = userEvent.setup();
    vi.spyOn(window, "confirm").mockReturnValue(true);
    render(<App />);

    await openAuthenticatedEditor(user);
    const activeProducts = screen.getByRole("spinbutton", { name: "Produk aktif" });
    await user.clear(activeProducts);
    await user.type(activeProducts, "99");
    await user.click(screen.getByRole("button", { name: "Simpan Perubahan" }));

    await user.click(screen.getByRole("button", { name: "Edit Dashboard" }));
    await user.click(screen.getByRole("button", { name: "Reset ke Default" }));

    const activeMetric = screen.getByText("Produk Aktif").closest("[data-metric-card]");
    expect(within(activeMetric).getByText("9")).toBeInTheDocument();
  });
});
