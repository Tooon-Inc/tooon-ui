// @tooon-inc/ui — Tooon API で作るアプリのための、見た目の部品。
// 決まり: 説明文を置かない・空の項目や「-」を出さない・灰色の箱で囲まない・ヘッダーは1行。
//
// 使い方:
//   import "@tooon-inc/ui/styles.css";
//   import { AppShell, TopBar, Body, Section, Button, Badge } from "@tooon-inc/ui";
//
// リンクは、フレームワークのリンク（Next.js の Link など）を `as` で渡せます。

import type {
  ComponentPropsWithoutRef,
  ElementType,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

type LinkLike = ElementType<{ href: string; className?: string; children?: ReactNode; "aria-current"?: "page" }>;

export type Tone = "muted" | "blue" | "amber" | "green" | "red";

/* ── 枠 */

export type NavItem = { href: string; label: string; icon?: ReactNode; current?: boolean };

export function AppShell(props: {
  brand: ReactNode;
  nav: NavItem[];
  foot?: ReactNode;
  as?: LinkLike;
  children: ReactNode;
}) {
  const Link = props.as ?? "a";
  return (
    <div className="t-shell">
      <nav className="t-side" aria-label="メニュー">
        <div className="t-brand">{props.brand}</div>
        {props.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="t-nav"
            aria-current={item.current ? "page" : undefined}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
        {props.foot ? <div className="t-side-foot">{props.foot}</div> : null}
      </nav>
      <div className="t-main">{props.children}</div>
    </div>
  );
}

export type Crumb = { label: string; href?: string };

/** 上の1行のバー。いる場所（パンくず）と、その画面の道具だけを置く */
export function TopBar(props: { crumbs: Crumb[]; tools?: ReactNode; as?: LinkLike }) {
  const Link = props.as ?? "a";
  const last = props.crumbs.length - 1;
  return (
    <header className="t-bar">
      <div className="t-crumbs">
        {props.crumbs.map((crumb, i) => (
          <span key={`${crumb.label}-${i}`} style={{ display: "contents" }}>
            {i > 0 ? <span aria-hidden>›</span> : null}
            {i === last || !crumb.href ? (
              <strong>{crumb.label}</strong>
            ) : (
              <Link href={crumb.href}>{crumb.label}</Link>
            )}
          </span>
        ))}
      </div>
      {props.tools ? <div className="t-bar-tools">{props.tools}</div> : null}
    </header>
  );
}

export function Body(props: { width?: "default" | "full"; children: ReactNode }) {
  return (
    <main className="t-body" data-width={props.width === "full" ? "full" : undefined}>
      {props.children}
    </main>
  );
}

export function Section(props: { title: ReactNode; meta?: ReactNode; tools?: ReactNode; children: ReactNode }) {
  return (
    <section className="t-section">
      <div className="t-section-head">
        <h2>{props.title}</h2>
        {props.meta ? <span>{props.meta}</span> : null}
        {props.tools ? <div style={{ marginLeft: "auto" }}>{props.tools}</div> : null}
      </div>
      {props.children}
    </section>
  );
}

/* ── ボタン */

type ButtonVariant = "default" | "primary" | "ghost";

export function Button({
  variant = "default",
  ...rest
}: ComponentPropsWithoutRef<"button"> & { variant?: ButtonVariant }) {
  return <button className="t-button" data-variant={variant} {...rest} />;
}

export function ButtonLink(props: {
  href: string;
  variant?: ButtonVariant;
  as?: LinkLike;
  children: ReactNode;
}) {
  const Link = (props.as ?? "a") as ElementType;
  return (
    <Link href={props.href} className="t-button" data-variant={props.variant ?? "default"}>
      {props.children}
    </Link>
  );
}

/* ── 入力 */

export function Field(props: { label: string; children: ReactNode }) {
  return (
    <label className="t-field">
      <span>{props.label}</span>
      {props.children}
    </label>
  );
}

export const Input = (props: InputHTMLAttributes<HTMLInputElement>) => (
  <input className="t-input" {...props} />
);
export const Textarea = (props: TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea className="t-input" {...props} />
);
export const Select = (props: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select className="t-input" {...props} />
);

/* ── 表示 */

export function Badge(props: { tone?: Tone; children: ReactNode }) {
  return (
    <span className="t-badge" data-tone={props.tone ?? "muted"}>
      {props.children}
    </span>
  );
}

const yen = new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" });

export function Money(props: { amount: number; size?: "default" | "total" }) {
  return <span className={props.size === "total" ? "t-total" : "t-money"}>{yen.format(props.amount)}</span>;
}

/** ラベルと値の並び。値がない項目は出さない */
export function Props(props: { items: [label: string, value: ReactNode | null | undefined][] }) {
  const shown = props.items.filter(([, value]) => value !== null && value !== undefined && value !== "");
  if (shown.length === 0) return null;
  return (
    <dl className="t-props">
      {shown.map(([label, value]) => (
        <div key={label} style={{ display: "contents" }}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** 進み具合。now より前は済み */
export function Steps(props: { steps: string[]; now: number }) {
  return (
    <ol className="t-steps">
      {props.steps.map((step, i) => (
        <li key={step} data-state={i < props.now ? "done" : i === props.now ? "now" : "todo"}>
          {step}
        </li>
      ))}
    </ol>
  );
}

export function Notice(props: { tone?: "default" | "red"; children: ReactNode }) {
  return (
    <div className="t-notice" data-tone={props.tone === "red" ? "red" : undefined} role="status">
      {props.children}
    </div>
  );
}

export function Empty(props: { children: ReactNode }) {
  return <div className="t-empty">{props.children}</div>;
}

/* ── 表 */

export type Column<T> = {
  key: string;
  label: string;
  align?: "left" | "right";
  render: (row: T) => ReactNode;
  name?: boolean;
  /** スマホでは隠す */
  wide?: boolean;
};

export function DataTable<T>(props: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  rowHref?: (row: T) => string;
  as?: LinkLike;
  empty?: ReactNode;
}) {
  const Link = props.as ?? "a";
  if (props.rows.length === 0) return <Empty>{props.empty ?? "まだありません"}</Empty>;
  return (
    <div className="t-table-wrap">
      <table className="t-table">
        <thead>
          <tr>
            {props.columns.map((c) => (
              <th key={c.key} className={[c.align === "right" ? "t-num" : "", c.wide ? "t-wide" : ""].join(" ").trim() || undefined}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {props.rows.map((row) => {
            const href = props.rowHref?.(row);
            return (
              <tr key={props.rowKey(row)} data-href={href ? "" : undefined}>
                {props.columns.map((c, i) => {
                  const content = c.render(row);
                  return (
                    <td
                      key={c.key}
                      className={[c.align === "right" ? "t-num" : "", c.name ? "t-name" : "", c.wide ? "t-wide" : ""].join(" ").trim() || undefined}
                    >
                      {href && i === 0 ? (
                        <Link href={href} className="t-row-link">
                          {content}
                        </Link>
                      ) : (
                        content
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
