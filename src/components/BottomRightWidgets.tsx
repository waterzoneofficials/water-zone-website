"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import IntroVideoCard, { type IntroViewState } from "@/components/IntroVideoCard";
import ChatBot from "@/components/ChatBot";

export default function BottomRightWidgets() {
  const pathname = usePathname();
  const [introState, setIntroState] = useState<IntroViewState>("collapsed");
  const [chatOpen, setChatOpen] = useState(false);

  if (pathname?.startsWith("/dealer") || pathname?.startsWith("/franchise")) {
    return null;
  }

  function handleIntroChange(next: IntroViewState) {
    setIntroState(next);
    if (next !== "collapsed") {
      setChatOpen(false);
    }
  }

  function handleChatOpenChange(nextOpen: boolean) {
    setChatOpen(nextOpen);
    if (nextOpen && introState !== "collapsed") {
      setIntroState("collapsed");
    }
  }

  return (
    <div className="wz-br-dock">
      <IntroVideoCard viewState={introState} onViewChange={handleIntroChange} />
      <ChatBot isOpen={chatOpen} onOpenChange={handleChatOpenChange} />
    </div>
  );
}
