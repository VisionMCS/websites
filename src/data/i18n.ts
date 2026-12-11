// Lightweight i18n dictionary: English / 简体中文 / 한국어.
// Covers all UI chrome, hints, product page, bag and list. Artist names and years stay as-is (proper nouns).
export type Lang = "en" | "zh" | "ko";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "zh", label: "中文" },
  { code: "ko", label: "한국어" },
];

export interface Dict {
  nav: { index: string; shop: string; info: string; auctions: string; help: string };
  search: string;
  account: string;
  wishlist: string;
  bag: string;
  signIn: string;
  accountNote: string;
  wishEmpty: string;
  wishAdd: string;
  wishAdded: string;
  hintWalk1: string; hintWalk2: string; hintFocus1: string; hintFocus2: string;
  kicker: string; headline: string; enter: string; pill: string;
  gallery: string; list: string; backToGallery: string; continueShopping: string; viewFullList: string;
  paper: string; size: string; signature: string; frame: string;
  paperV: string[]; signatureV: string[]; frameV: string[];
  addToBag: string; viewRoom: string; tax: string; of: string;
  accTitle: string[]; accBody: string[];
  collection: string;
  yourBag: string; subtotal: string; checkout: string; emptyBag: string; remove: string; viewCart: string;
  checkoutBusy: string; checkoutFailed: string; checkoutHint: string; total: string;
  listTitle: string;
}

export const DICT: Record<Lang, Dict> = {
  en: {
    nav: { index: "Index", shop: "Shop", info: "Info", auctions: "Auctions", help: "Help" },
    search: "Search…", account: "Account", wishlist: "Wishlist", bag: "Bag",
    signIn: "Sign in", accountNote: "Demo only — nothing is stored or sent.",
    wishEmpty: "No saved prints yet. Tap the heart on a print to save it.",
    wishAdd: "♡ Save", wishAdded: "♥ Saved",
    hintWalk1: "Scroll or drag to walk round", hintWalk2: "Click a painting to look closer",
    hintFocus1: "Click the painting to open it", hintFocus2: "Esc or click away to step back",
    kicker: "YOU ARE WALKING PAST", headline: "HAUNTED HALL", enter: "ENTER THE COLLECTION →", pill: "OPEN THE PRINT",
    gallery: "GALLERY", list: "LIST", backToGallery: "← Back to the hall", continueShopping: "Continue shopping", viewFullList: "VIEW FULL LIST →",
    paper: "Paper", size: "Size", signature: "Signature", frame: "Frame",
    paperV: ["Art Paper", "Fine Art Paper", "Recycled Paper"],
    signatureV: ["Unsigned", "Signed and Numbered"],
    frameV: ["Unframed", "Classic Frame", "Framed Canvas"],
    addToBag: "ADD TO BAG", viewRoom: "View in room", tax: "Prices include VAT. Shipping calculated at checkout.", of: "of",
    accTitle: ["Paper & Sizes", "Delivery Info", "Returns Policy"],
    accBody: [
      "Art Paper is a smooth 200 gsm matte stock. Fine Art Paper is a 310 gsm cotton rag with a soft texture. Recycled Paper is 100% post-consumer fibre.",
      "Prints are made to order and ship rolled in a tube within 3–5 working days. Framed pieces ship flat within 7–10 working days.",
      "Unframed prints can be returned within 30 days in their original tube. Signed editions are final sale.",
    ],
    collection: "Get the Collection",
    yourBag: "Your Bag", subtotal: "Subtotal", checkout: "CHECKOUT →", emptyBag: "YOUR BAG IS EMPTY", remove: "Remove", viewCart: "VIEW CART →",
    checkoutBusy: "Processing…", checkoutFailed: "Checkout failed", checkoutHint: "Demo checkout — connect a Shopify Storefront API token to place real orders.", total: "Total",
    listTitle: "Haunted Hall — All Prints",
  },
  zh: {
    nav: { index: "首页", shop: "商店", info: "关于", auctions: "拍卖", help: "帮助" },
    search: "搜索…", account: "账户", wishlist: "心愿单", bag: "购物袋",
    signIn: "登录", accountNote: "仅为演示 — 不存储、不发送任何信息。",
    wishEmpty: "还没有收藏的画作。点击画作上的心形即可收藏。",
    wishAdd: "♡ 收藏", wishAdded: "♥ 已收藏",
    hintWalk1: "滚动或拖拽以走动", hintWalk2: "点击画作查看细节",
    hintFocus1: "点击画作打开它", hintFocus2: "按 Esc 或点击别处返回",
    kicker: "你正走过", headline: "闹鬼大厅", enter: "进入完整系列 →", pill: "打开这幅画",
    gallery: "画廊", list: "列表", backToGallery: "← 返回大厅", continueShopping: "继续逛", viewFullList: "查看全部系列 →",
    paper: "纸张", size: "尺寸", signature: "签名", frame: "装裱",
    paperV: ["艺术纸", "美术纸", "再生纸"],
    signatureV: ["无签名", "签名并编号"],
    frameV: ["无框", "经典画框", "绷框画布"],
    addToBag: "加入购物袋", viewRoom: "在房间中查看", tax: "价格已含增值税。运费于结算时计算。", of: "/",
    accTitle: ["纸张与尺寸", "配送信息", "退货政策"],
    accBody: [
      "艺术纸为 200 gsm 平滑哑光纸。美术纸为 310 gsm 棉质、触感柔和。再生纸为 100% 消费后回收纤维。",
      "画作按需制作，卷装于筒内，3–5 个工作日内发货。带框作品平装发货，7–10 个工作日内送达。",
      "无框画作可在 30 天内以原筒退回。签名限量版为最终售出，不退不换。",
    ],
    collection: "收藏系列",
    yourBag: "购物袋", subtotal: "小计", checkout: "去结算 →", emptyBag: "购物袋是空的", remove: "移除", viewCart: "查看购物车 →",
    checkoutBusy: "处理中…", checkoutFailed: "结算失败", checkoutHint: "演示结算 — 接入 Shopify 店面 API 令牌后即可真实下单。", total: "合计",
    listTitle: "闹鬼大厅 — 全部画作",
  },
  ko: {
    nav: { index: "인덱스", shop: "쇼핑", info: "소개", auctions: "경매", help: "도움말" },
    search: "검색…", account: "계정", wishlist: "위시리스트", bag: "장바구니",
    signIn: "로그인", accountNote: "데모 전용 — 아무것도 저장 또는 전송되지 않습니다.",
    wishEmpty: "저장된 프린트가 없습니다. 프린트의 하트를 눌러 저장하세요.",
    wishAdd: "♡ 저장", wishAdded: "♥ 저장됨",
    hintWalk1: "스크롤 또는 드래그로 이동", hintWalk2: "그림을 클릭해 자세히 보기",
    hintFocus1: "그림을 클릭해 열기", hintFocus2: "Esc 또는 바깥 클릭으로 물러나기",
    kicker: "지금 지나가는 중", headline: "고스트 홀", enter: "컬렉션 입장 →", pill: "프린트 열기",
    gallery: "갤러리", list: "목록", backToGallery: "← 홀로 돌아가기", continueShopping: "쇼핑 계속", viewFullList: "전체 컬렉션 보기 →",
    paper: "용지", size: "크기", signature: "서명", frame: "액자",
    paperV: ["아트 페이퍼", "파인 아트 페이퍼", "리사이클드 페이퍼"],
    signatureV: ["무서명", "서명 및 넘버링"],
    frameV: ["액자 없음", "클래식 액자", "캔버스 액자"],
    addToBag: "장바구니 담기", viewRoom: "룸에서 보기", tax: "가격에 VAT 포함. 배송비는 결제 시 계산.", of: "/",
    accTitle: ["용지 및 크기", "배송 정보", "반품 정책"],
    accBody: [
      "아트 페이퍼는 매끄러운 200gsm 무광 용지입니다. 파인 아트 페이퍼는 310gsm 면(코튼 랙)으로 부드러운 질감입니다. 리사이클드 페이퍼는 100% 소비자 재활용 섬유입니다.",
      "프린트는 주문 제작되어 튜브에 말아 3–5 영업일 내 발송됩니다. 액자 작품은 평면 포장으로 7–10 영업일 내 발송됩니다.",
      "액자 없는 프린트는 30일 내 원래 튜브 상태로 반품 가능합니다. 서명 한정판은 최종 판매입니다.",
    ],
    collection: "컬렉션 보기",
    yourBag: "장바구니", subtotal: "소계", checkout: "결제하기 →", emptyBag: "장바구니가 비어 있습니다", remove: "삭제", viewCart: "장바구니 보기 →",
    checkoutBusy: "처리 중…", checkoutFailed: "결제 실패", checkoutHint: "데모 결제 — Shopify 스토어フロント 토큰을 연결하면 실제 주문이 가능합니다.", total: "합계",
    listTitle: "고스트 홀 — 모든 프린트",
  },
};

// Currency display for the top-right selector.
export type Currency = "USD" | "EUR" | "KRW";
export const CURRENCIES: { code: Currency; symbol: string; rate: number }[] = [
  { code: "USD", symbol: "$", rate: 1 },
  { code: "EUR", symbol: "€", rate: 0.92 },
  { code: "KRW", symbol: "₩", rate: 1350 },
];
export function formatPrice(usd: number, cur: Currency): string {
  const c = CURRENCIES.find((x) => x.code === cur)!;
  const v = usd * c.rate;
  return cur === "KRW" ? `${c.symbol} ${Math.round(v).toLocaleString("en-US")}` : `${c.symbol} ${v.toFixed(2)}`;
}
