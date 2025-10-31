"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { PATHS } from "@/commons/constants/url";

/**
 * 사용자 정보 타입
 */
interface User {
  _id: string;
  name: string;
}

/**
 * Auth Context 타입
 */
interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  /**
   * 로그인 상태 확인
   * - 로컬스토리지에 accessToken이 있으면 로그인 상태
   */
  const checkLoginStatus = useCallback(() => {
    if (typeof window === "undefined") return;

    const accessToken = localStorage.getItem("accessToken");
    const userData = localStorage.getItem("user");

    if (accessToken) {
      setIsLoggedIn(true);
      if (userData) {
        try {
          setUser(JSON.parse(userData));
        } catch {
          setUser(null);
        }
      }
    } else {
      setIsLoggedIn(false);
      setUser(null);
    }
  }, []);

  /**
   * 로그인 페이지로 이동
   */
  const login = useCallback(() => {
    router.push(PATHS.AUTH.LOGIN);
  }, [router]);

  /**
   * 로그아웃
   * - 로컬스토리지에서 accessToken, user 제거
   * - 로그인 페이지로 이동
   */
  const logout = useCallback(() => {
    if (typeof window === "undefined") return;

    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUser(null);
    router.push(PATHS.AUTH.LOGIN);
  }, [router]);

  /**
   * 최초 마운트 시 로그인 상태 확인
   */
  useEffect(() => {
    checkLoginStatus();
  }, [checkLoginStatus]);

  /**
   * 로컬스토리지 변경 감지 (실시간 동기화)
   * - 다른 탭/창에서 로그인/로그아웃 시에도 반영
   */
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "accessToken" || e.key === "user") {
        checkLoginStatus();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [checkLoginStatus]);

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
