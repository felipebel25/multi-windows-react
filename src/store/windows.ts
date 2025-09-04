import { create } from "zustand";

export type AppWindow = {
  id: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  children?: React.ReactNode;
};

type WindowState = {
  windows: AppWindow[];
  addWindow: (partial?: Partial<Omit<AppWindow, "id" | "zIndex">>) => void;
  removeWindow: (id: string) => void;
  bringToFront: (id: string) => void;
  updateWindowRect: (
    id: string,
    rect: Partial<Pick<AppWindow, "x" | "y" | "width" | "height">>
  ) => void;
};

let nextId = 1;

export const useWindowStore = create<WindowState>((set) => ({
  windows: [],
  addWindow: (partial) =>
    set((state) => {
      const maxZ = state.windows.length
        ? Math.max(...state.windows.map((w) => w.zIndex))
        : 0;
      const newWindow: AppWindow = {
        id: `win-${nextId++}`,
        title: partial?.title ?? "Window",
        x: partial?.x ?? 80,
        y: partial?.y ?? 80,
        width: partial?.width ?? 420,
        height: partial?.height ?? 300,
        zIndex: maxZ + 1,
        children: partial?.children,
      };
      return { windows: [...state.windows, newWindow] };
    }),
  removeWindow: (id) =>
    set((state) => ({ windows: state.windows.filter((w) => w.id !== id) })),
  bringToFront: (id) =>
    set((state) => {
      const maxZ = state.windows.length
        ? Math.max(...state.windows.map((w) => w.zIndex))
        : 0;
      return {
        windows: state.windows.map((w) =>
          w.id === id ? { ...w, zIndex: maxZ + 1 } : w
        ),
      };
    }),
  updateWindowRect: (id, rect) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, ...rect } : w)),
    })),
}));
