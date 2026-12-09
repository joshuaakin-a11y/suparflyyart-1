"use client";

import type { Auction } from "@/lib/commerce/types";
import { formatAmount, formatEnds, timeLeft } from "@/lib/art/gallery";
import { useNow } from "@/lib/hooks/useNow";

interface AuctionStatusProps {
  auction: Auction;
  onBid: () => void;
}

/**
 * The bid block on a card: current (or opening) bid, bid count, time left —
 * live, refreshed every 30 s — and the "Place a bid" button. Before the clock
 * is known (server render) it shows the closing date instead of a countdown.
 */
export function AuctionStatus({ auction, onBid }: AuctionStatusProps) {
  const now = useNow();
  const left = now === null ? formatEnds(auction.endsAt) : timeLeft(auction.endsAt, now);
  const closed = now !== null && left === null;
  const hasBids = auction.currentBid != null;

  return (
    <div className="mt-2 sm:mt-3">
      <p className="text-[0.8rem] font-medium tracking-[0.02em] sm:text-[0.95rem]">
        <span className="block text-[0.58rem] font-medium uppercase tracking-[0.2em] text-denim/70 sm:mr-2 sm:inline sm:text-[0.7rem]">
          {hasBids ? "Current bid" : "Opening bid"}
        </span>
        {formatAmount(hasBids ? auction.currentBid! : auction.startingBid)}
      </p>
      <p className="mt-1 text-[0.72rem] text-denim/75 sm:text-[0.85rem]">
        {auction.bids} {auction.bids === 1 ? "bid" : "bids"} <span aria-hidden="true">·</span>{" "}
        <span className={closed ? "" : "text-balloon"}>{closed ? "Bidding closed" : left}</span>
      </p>
      {!closed && (
        <button
          type="button"
          onClick={onBid}
          className="art-bid-button mt-3 font-ui text-[0.62rem] font-medium uppercase tracking-[0.2em] sm:mt-4 sm:text-[0.72rem] sm:tracking-[0.24em]"
        >
          Place a bid <span aria-hidden="true">→</span>
        </button>
      )}
    </div>
  );
}
