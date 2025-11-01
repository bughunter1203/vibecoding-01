"use client";

import styles from "./styles.module.css";
import Button from "@/commons/components/button";
import { useNavigation } from "./hooks/index.link.routing.hook";
import { useLayoutArea } from "./hooks/index.area.hook";
import { useAuth } from "@/commons/providers/auth/auth.provider";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { diariesNav, picturesNav, navigateTo, navigateToLogo } = useNavigation();
  const { visibility } = useLayoutArea();
  const { isLoggedIn, user, login, logout } = useAuth();

  return (
    <div className={styles.layout} data-testid="layout">
      {visibility.header && (
        <header className={styles.header} data-testid="layout-header">
          <div
            className={styles.logo}
            onClick={navigateToLogo}
            data-testid="logo"
          >
            <span className={styles.logoText}>민지의 다이어리</span>
          </div>

          {/* 인증 상태 UI */}
          {isLoggedIn && user ? (
            <div className={styles.authStatus}>
              <span className={styles.userName} data-testid="user-name">{user.name}</span>
              <Button
                variant="secondary"
                size="small"
                theme="light"
                className={styles.logoutButton}
                onClick={logout}
                data-testid="logout-button"
              >
                로그아웃
              </Button>
            </div>
          ) : (
            <Button
              variant="primary"
              size="small"
              theme="light"
              onClick={login}
              data-testid="login-button"
            >
              로그인
            </Button>
          )}
        </header>
      )}
      {visibility.header && <div className={styles.gap} />}
      {visibility.banner && (
        <div className={styles.banner} data-testid="layout-banner">
          <img
            src="/images/banner.png"
            alt="Banner"
            className={styles.bannerImage}
          />
        </div>
      )}
      {visibility.banner && <div className={styles.gap} />}
      {visibility.navigation && (
        <nav className={styles.navigation} data-testid="layout-navigation">
          <div className={styles.tabContainer}>
            <div
              className={`${styles.tab} ${diariesNav.isActive ? styles.tabActive : ''}`}
              onClick={() => navigateTo(diariesNav.path)}
              data-testid="nav-diaries"
            >
              <span className={diariesNav.isActive ? styles.tabText : styles.tabTextInactive}>
                일기보관함
              </span>
            </div>
            <div
              className={`${styles.tab} ${picturesNav.isActive ? styles.tabActive : ''}`}
              onClick={() => navigateTo(picturesNav.path)}
              data-testid="nav-pictures"
            >
              <span className={picturesNav.isActive ? styles.tabText : styles.tabTextInactive}>
                사진보관함
              </span>
            </div>
          </div>
        </nav>
      )}
      <main className={styles.children}>{children}</main>
      {visibility.footer && (
        <footer className={styles.footer} data-testid="layout-footer">
          <div className={styles.footerContent}>
            <div className={styles.footerLogo}>민지의 다이어리</div>
            <div className={styles.footerInfo}>대표 : {"{name}"}</div>
            <div className={styles.footerCopyright}>
              Copyright © 2024. {"{name}"} Co., Ltd.
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
