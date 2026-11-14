import React, { useEffect, useState } from "react";
import { m, AnimatePresence } from "motion/react";
import { TRANSITION_BASE } from "../../lib/motion";
import {
  Plus,
  Minus,
  ScanLine,
  CloudOff,
  Cloud,
  ShoppingCart,
  ReceiptText,
  Package,
  Coffee,
} from "../icons/Icons";
import { useLanguage } from "../../context/LanguageContext";
import { BLoCStreamEvent } from "../../types/stream";
import { createStreamEvent } from "../../lib/streamUtils";
import { SAFE_BOTTOM, SAFE_TOP } from "./DeviceFrame";
import { AppSnackbar } from "./AppSnackbar";
import { posDemo } from "../../data/deviceDemos";
import { PosDemoItem } from "../../types/portfolio";

interface PosScreenProps {
  direction?: number;
  onDispatchEvent?: (event: BLoCStreamEvent) => void;
  activeBeat?: number;
  /** Reports connectivity so the device status bar can mirror it. */
  onOnlineChange?: (online: boolean) => void;
}

interface QueuedOrder {
  id: string;
  total: number;
  itemCount: number;
}

// Deep green accent of the POS app.
const POS_GREEN = "#006c4c";

export const PosScreen: React.FC<PosScreenProps> = ({
  onDispatchEvent,
  activeBeat,
  onOnlineChange,
}) => {
  const { t } = useLanguage();
  const [isCompleted, setIsCompleted] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [pendingSyncCount, setPendingSyncCount] = useState(0);
  const [queuedOrders, setQueuedOrders] = useState<QueuedOrder[]>([]);
  const [justSynced, setJustSynced] = useState(0);
  const [dismissedSnackbar, setDismissedSnackbar] = useState<string | null>(
    null,
  );

  // Adjust state when activeBeat prop changes
  const [prevBeat, setPrevBeat] = useState(activeBeat);
  if (activeBeat !== prevBeat) {
    setPrevBeat(activeBeat);
    if (activeBeat === 0) {
      setIsOnline(true);
      setIsCompleted(false);
      setJustSynced(0);
    } else if (activeBeat === 1) {
      setIsOnline(false);
      setIsCompleted(false);
      setJustSynced(0);
      setPendingSyncCount((prev) => (prev === 0 ? 1 : prev));
    } else if (activeBeat === 2) {
      // Reconnected: the queue replays and drains.
      setIsCompleted(false);
      setIsOnline(true);
      setJustSynced(Math.max(pendingSyncCount, 1));
      setPendingSyncCount(0);
      setQueuedOrders([]);
    }
  }

  useEffect(() => {
    onOnlineChange?.(isOnline);
  }, [isOnline, onOnlineChange]);

  const [cartItems, setCartItems] = useState<PosDemoItem[]>(
    posDemo.startingCart,
  );

  const totalAmount = cartItems.reduce((acc, it) => acc + it.price * it.qty, 0);
  const itemTotal = cartItems.reduce((acc, it) => acc + it.qty, 0);
  // Thai prices include 7% VAT; the summary shows the included share.
  const vatIncluded = (totalAmount * 7) / 107;

  const updateItemQty = (id: string, delta: number) => {
    const updated = cartItems
      .map((it) =>
        it.id === id ? { ...it, qty: Math.max(0, it.qty + delta) } : it,
      )
      .filter((it) => it.qty > 0);

    setCartItems(updated);
    setIsCompleted(false);

    const newTotal = updated.reduce((acc, i) => acc + i.price * i.qty, 0);

    onDispatchEvent?.(
      createStreamEvent({
        projectId: "pos-system",
        source: "PosScreen",
        type: "bloc_event",
        tag: "CART_MUTATION",
        name: "UpdateCartItemEvent",
        stateName: "CartUpdatedState",
        details: `SKU updated ➔ New Order Total: ฿${newTotal}`,
        payload: {
          itemsCount: updated.reduce((acc, i) => acc + i.qty, 0),
          totalAmount: newTotal,
        },
        latencyMs: 0.5,
      }),
    );
  };

  const handleAddSampleItem = () => {
    const scanned = posDemo.scannedItem;
    const existing = cartItems.find((it) => it.sku === scanned.sku);
    if (existing) {
      updateItemQty(existing.id, 1);
      return;
    }
    setCartItems((prev) => [...prev, scanned]);
    setIsCompleted(false);

    onDispatchEvent?.(
      createStreamEvent({
        projectId: "pos-system",
        source: "PosScreen",
        type: "bloc_event",
        tag: "BARCODE_SCAN",
        name: `BarcodeScannedEvent(${scanned.sku})`,
        stateName: "CartUpdatedState",
        details: `Scanned ${scanned.sku} ➔ added to cart (฿${scanned.price})`,
        payload: {
          sku: scanned.sku,
          price: scanned.price,
        },
        latencyMs: 0.3,
      }),
    );
  };

  const handleFlushQueue = () => {
    setIsOnline(true);
    const count = pendingSyncCount;
    const ordersToSync = [...queuedOrders];
    setPendingSyncCount(0);
    setQueuedOrders([]);
    setJustSynced(count);
    setDismissedSnackbar(null);

    onDispatchEvent?.(
      createStreamEvent({
        projectId: "pos-system",
        source: "PosScreen",
        type: "sqlite_queue",
        tag: "QUEUE_FLUSH",
        name: "IdempotentSyncQueue::FlushPending",
        stateName: "BatchReconciledState",
        details: `Replayed ${count} queued transactions; the server drops duplicate UUIDs.`,
        payload: {
          flushedCount: count,
          syncedOrders: ordersToSync,
          strategy: "IDEMPOTENT_REPLAY",
        },
        latencyMs: 12.4,
      }),
    );
  };

  const toggleNetwork = () => {
    const nextState = !isOnline;
    setIsOnline(nextState);
    setJustSynced(0);

    onDispatchEvent?.(
      createStreamEvent({
        projectId: "pos-system",
        source: "PosScreen",
        type: "telemetry",
        tag: nextState ? "NET_ONLINE" : "NET_OFFLINE",
        name: nextState ? "NetworkRestoredEvent" : "NetworkDroppedEvent",
        stateName: nextState
          ? "NetworkConnectedState"
          : "OfflineModeActiveState",
        details: nextState
          ? `Network active. Replaying the local queue.`
          : `Network disconnected. New transactions go to the local SQLite queue.`,
        payload: {
          isOnline: nextState,
          storage: "sqlite_queue",
        },
        latencyMs: 0.6,
      }),
    );

    if (nextState && pendingSyncCount > 0) {
      handleFlushQueue();
    }
  };

  const handleCommitCheckout = () => {
    setIsCompleted(true);
    setDismissedSnackbar(null);
    setJustSynced(0);
    const txId = `uuid_tx_${Math.random().toString(36).substring(2, 8)}`;

    let nextQueue = queuedOrders;
    if (!isOnline) {
      nextQueue = [
        ...queuedOrders,
        { id: txId, total: totalAmount, itemCount: itemTotal },
      ];
      setQueuedOrders(nextQueue);
      setPendingSyncCount((prev) => prev + 1);
    }

    onDispatchEvent?.(
      createStreamEvent({
        projectId: "pos-system",
        source: "PosScreen",
        type: isOnline ? "bloc_event" : "sqlite_queue",
        tag: isOnline ? "HTTP_COMMIT" : "SQLITE_QUEUE",
        name: isOnline ? "CommitTransactionEvent" : "EnqueueOfflineTransaction",
        stateName: isOnline
          ? "TransactionCommittedState"
          : "OfflineEnqueuedState",
        details: isOnline
          ? `Idempotency UUID: ${txId} ➔ 200 OK via REST API (฿${totalAmount})`
          : `No connection. Enqueued in SQLite queue (Pending Sync: ${
              pendingSyncCount + 1
            })`,
        payload: {
          idempotencyKey: txId,
          total: totalAmount,
          itemCount: itemTotal,
          queuedOrders: isOnline ? undefined : nextQueue,
        },
        latencyMs: isOnline ? 1.8 : 0.4,
      }),
    );
  };

  const snackbar = isCompleted
    ? isOnline
      ? t("ชำระเงินแล้ว · ส่งเข้าระบบแล้ว", "Paid · sent to server")
      : t(
          `บันทึกไว้ในเครื่อง · รอส่ง ${pendingSyncCount} รายการ`,
          `Saved on device · ${pendingSyncCount} waiting to sync`,
        )
    : justSynced > 0
      ? t(
          `กลับมาออนไลน์ · ส่ง ${justSynced} ออเดอร์แล้ว`,
          `Back online · ${justSynced} order(s) synced`,
        )
      : null;

  // Snackbars dismiss themselves, as in Material.
  useEffect(() => {
    if (!snackbar) return;
    const id = window.setTimeout(() => setDismissedSnackbar(snackbar), 2600);
    return () => window.clearTimeout(id);
  }, [snackbar]);
  const visibleSnackbar =
    snackbar && snackbar !== dismissedSnackbar ? snackbar : null;

  return (
    <div className="absolute inset-0 flex flex-col bg-pos-surface text-pos-on-surface font-sans select-none">
      {/* App bar */}
      <header className={`${SAFE_TOP} bg-white shadow-app-bar`}>
        <div className="flex h-12 items-center gap-2 pl-4 pr-2">
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[15px] font-semibold">
              {t("ขายหน้าร้าน", "Checkout")}
            </p>
            <p className="truncate text-[11px] text-pos-on-surface-variant">
              {t(posDemo.tillLabel.th, posDemo.tillLabel.en)}
            </p>
          </div>
          <button
            type="button"
            onClick={toggleNetwork}
            aria-label={t(
              "จำลองเปิด/ปิดอินเทอร์เน็ต",
              "Simulate going online or offline",
            )}
            title={t("แตะเพื่อจำลองออฟไลน์", "Tap to simulate offline")}
            className={`flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold transition-colors ${
              isOnline
                ? "bg-pos-green-50 text-pos-green-text"
                : "bg-pos-amber-chip text-pos-amber-on-chip"
            }`}
          >
            {isOnline ? (
              <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <CloudOff className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {isOnline ? t("ออนไลน์", "Online") : t("ออฟไลน์", "Offline")}
          </button>
        </div>
      </header>

      {/* Offline banner */}
      <AnimatePresence initial={false}>
        {!isOnline && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={TRANSITION_BASE}
            className="flex items-start gap-2 bg-pos-amber-50 px-4 py-2 text-[11px] leading-snug text-pos-amber-text"
          >
            <CloudOff
              className="mt-0.5 h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            />
            <span>
              {t(
                "ไม่มีอินเทอร์เน็ต ขายต่อได้ตามปกติ ออเดอร์จะถูกส่งเมื่อกลับมาออนไลน์",
                "No connection. Keep selling; orders send when you're back online.",
              )}
              {pendingSyncCount > 0 && (
                <strong className="font-semibold">
                  {" "}
                  {t(
                    `(รอส่ง ${pendingSyncCount})`,
                    `(${pendingSyncCount} queued)`,
                  )}
                </strong>
              )}
            </span>
          </m.div>
        )}
      </AnimatePresence>

      <div
        data-lenis-prevent
        className="flex-1 space-y-2.5 overflow-y-auto p-3 scrollbar-none"
      >
        {/* Scan */}
        <button
          type="button"
          onClick={handleAddSampleItem}
          className="flex h-11 w-full cursor-pointer items-center gap-2 rounded-xl border border-pos-outline bg-white px-3 text-[13px] text-pos-on-surface-variant hover:border-pos-outline-hover"
        >
          <ScanLine
            className="h-[18px] w-[18px]"
            style={{ color: POS_GREEN }}
            aria-hidden="true"
          />
          {t("สแกนบาร์โค้ดหรือค้นหาสินค้า", "Scan barcode or search")}
        </button>

        {/* Cart */}
        <ul className="overflow-hidden rounded-2xl bg-white shadow-app-card">
          {cartItems.length === 0 && (
            <li className="px-4 py-6 text-center text-[12px] text-pos-on-surface-variant">
              {t("ยังไม่มีสินค้าในตะกร้า", "Cart is empty")}
            </li>
          )}
          {cartItems.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 border-t border-pos-outline-soft px-3 py-2.5 first:border-t-0"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-pos-mint text-pos-green">
                {item.sku.startsWith("COF") ? (
                  <Coffee className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Package className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium">{item.name}</p>
                <p className="text-[11px] tabular-nums text-pos-on-surface-variant">
                  ฿{item.price} × {item.qty}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-[13px] font-semibold tabular-nums">
                  ฿{item.price * item.qty}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateItemQty(item.id, -1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                    className="grid h-6 w-6 cursor-pointer place-items-center rounded-full border border-pos-outline text-pos-icon"
                  >
                    <Minus className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateItemQty(item.id, 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                    className="grid h-6 w-6 cursor-pointer place-items-center rounded-full border border-pos-outline text-pos-icon"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <div className="rounded-2xl bg-white px-4 py-3 shadow-app-card">
          <div className="flex justify-between text-[12px] text-pos-on-surface-variant">
            <span>{t(`สินค้า ${itemTotal} ชิ้น`, `${itemTotal} items`)}</span>
            <span className="tabular-nums">฿{totalAmount}.00</span>
          </div>
          <div className="flex justify-between text-[12px] text-pos-on-surface-variant">
            <span>{t("รวม VAT 7%", "Incl. VAT 7%")}</span>
            <span className="tabular-nums">฿{vatIncluded.toFixed(2)}</span>
          </div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-[13px] font-semibold">
              {t("ยอดสุทธิ", "Total")}
            </span>
            <span
              className="text-[22px] font-bold tabular-nums"
              style={{ color: POS_GREEN }}
            >
              ฿{totalAmount}.00
            </span>
          </div>
        </div>
      </div>

      {/* Pay */}
      <div className="relative px-3 pb-2 pt-1">
        <AppSnackbar message={visibleSnackbar} />
        <m.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={handleCommitCheckout}
          disabled={cartItems.length === 0}
          className="flex h-12 w-full cursor-pointer items-center justify-between rounded-full px-5 text-white transition-opacity disabled:cursor-default disabled:opacity-40"
          style={{ backgroundColor: POS_GREEN }}
        >
          <span className="text-[14px] font-semibold">
            {t("ชำระเงิน", "Charge")}
          </span>
          <span className="text-[15px] font-bold tabular-nums">
            ฿{totalAmount}
          </span>
        </m.button>
      </div>

      {/* Navigation bar */}
      <nav
        aria-label={t("เมนูแอป", "App navigation")}
        className={`${SAFE_BOTTOM} grid grid-cols-3 border-t border-pos-outline-soft bg-white pt-2`}
      >
        {[
          { id: "sell", icon: ShoppingCart, label: t("ขาย", "Sell") },
          { id: "orders", icon: ReceiptText, label: t("ออเดอร์", "Orders") },
          { id: "stock", icon: Package, label: t("สินค้า", "Products") },
        ].map(({ id, icon: Icon, label }) => {
          const active = id === "sell";
          return (
            <span
              key={id}
              className="flex flex-col items-center gap-1 text-[11px]"
            >
              <span
                className={`relative grid h-7 w-14 place-items-center rounded-full ${
                  active
                    ? "bg-pos-green-100 text-pos-on-green-container"
                    : "text-pos-on-surface-variant"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                {id === "orders" && pendingSyncCount > 0 && (
                  <span className="absolute right-2.5 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-pos-error px-1 text-[9px] font-bold text-white">
                    {pendingSyncCount}
                  </span>
                )}
              </span>
              <span
                className={
                  active
                    ? "font-semibold text-pos-on-surface"
                    : "text-pos-on-surface-variant"
                }
              >
                {label}
              </span>
            </span>
          );
        })}
      </nav>
    </div>
  );
};

export default PosScreen;
