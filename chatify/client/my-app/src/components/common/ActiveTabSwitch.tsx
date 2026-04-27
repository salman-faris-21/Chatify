"use client";

import { useChatStore } from "@/store/useChatStore";

export default function ActiveTabSwitch() {
  const { activeTab, setActiveTab } = useChatStore();

  return <div className="tabs tabs-boxed bg-transparent p-2 m-2">...</div>;
}
