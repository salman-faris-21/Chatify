"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ChatPage from "@/app/chat/page";
import { useAuthStore } from "@/store/useAuthStore";
import PageLoader from "@/components/common/PageLoader";

export default function HomePage() {
  const { checkAuth, isCheckingAuth, authUser } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (!isCheckingAuth && !authUser) {
      router.replace("/login");
    }
  }, [authUser, isCheckingAuth, router]);

  if (isCheckingAuth) return <PageLoader />;

  if (!authUser) return null;

  return <ChatPage />;
}