import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  PieChart,
  Pie as RechartsPie,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  LabelList,
} from "recharts";

const Depth = createContext(2);
const COLORS = ["#2563eb", "#f59e0b", "#9ca3af", "#10b981", "#ef4444"];
const EMPHASIS = "#2563eb";
const BAR = "#93c5fd";
const ROW = 36;

export function Page({ title, summary, children }) {
  return (
    <main>
      <header>
        <h1>{title}</h1>
        {summary ? <p className="summary">{summary}</p> : null}
      </header>
      <Depth.Provider value={2}>{children}</Depth.Provider>
    </main>
  );
}

export function Section({ heading, children }) {
  const level = useContext(Depth);
  const Tag = level <= 2 ? "h2" : level === 3 ? "h3" : "h4";
  return (
    <section className={`sec lv${Math.min(level, 4)}`}>
      <Tag>{heading}</Tag>
      <Depth.Provider value={level + 1}>{children}</Depth.Provider>
    </section>
  );
}

export function Text({ children }) {
  return <p>{children}</p>;
}

export function Callout({ tone = "info", lead, children }) {
  return (
    <aside className={`callout ${tone}`}>
      {lead ? <div className="lead">{lead}</div> : null}
      <div className="cbody">{children}</div>
    </aside>
  );
}

function Li({ item }) {
  if (item && typeof item === "object" && "text" in item) {
    return (
      <li>
        {item.text}
        {item.items ? (
          <ul>
            {item.items.map((sub, index) => (
              <Li key={index} item={sub} />
            ))}
          </ul>
        ) : null}
      </li>
    );
  }
  return <li>{item}</li>;
}

export function BulletList({ items }) {
  return (
    <ul className="bl">
      {items.map((item, index) => (
        <Li key={index} item={item} />
      ))}
    </ul>
  );
}

export function Metrics({ metrics }) {
  return (
    <div className="metrics">
      {metrics.map((metric) => (
        <div className="metric" key={metric.label}>
          <div className="mv">{metric.value}</div>
          <div className="ml">{metric.label}</div>
          {metric.detail ? <div className="md">{metric.detail}</div> : null}
        </div>
      ))}
    </div>
  );
}

function cellContent(value) {
  if (value && typeof value === "object" && "text" in value) {
    return <span className={value.tone ? `tone-${value.tone}` : undefined}>{value.text}</span>;
  }
  return value;
}

export function Table({ columns, rows, emphasis }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => {
            const label = typeof row[0] === "string" ? row[0] : "";
            return (
              <tr key={rowIndex} className={label === "Total" ? "total" : undefined}>
                {row.map((value, columnIndex) => (
                  <td key={columnIndex} className={columnIndex === emphasis ? "emph" : undefined}>
                    {cellContent(value)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function pointOf(payload) {
  const item = payload && payload[0];
  if (!item) return null;
  return item.payload || item;
}

function ChartTip({ active, payload }) {
  if (!active) return null;
  const point = pointOf(payload);
  if (!point) return null;
  const title = point.label ?? point.name;
  const value = point.display ?? point.value;
  if (title == null && value == null) return null;
  return (
    <div className="tip">
      {title != null ? <div className="tip-k">{title}</div> : null}
      {value != null ? <div className="tip-v">{value}</div> : null}
      {point.meta ? <div className="tip-m">{point.meta}</div> : null}
    </div>
  );
}

function TipBody({ point }) {
  return (
    <div className="tip" role="tooltip">
      <div className="tip-k">{point.label}</div>
      <div className="tip-v">{point.display ?? point.value}</div>
      {point.meta ? <div className="tip-m">{point.meta}</div> : null}
    </div>
  );
}

function useNarrow(ref) {
  const [narrow, setNarrow] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 799px)").matches,
  );
  useEffect(() => {
    const media = window.matchMedia("(max-width: 799px)");
    const apply = () => setNarrow(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el || narrow) return undefined;
    const check = () => {
      if (el.scrollWidth > el.clientWidth + 2) setNarrow(true);
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [narrow, ref]);
  return narrow;
}

function BarSeries({ bars, emphasis, hot }) {
  const max = Math.max(...bars.map((bar) => bar.value));
  return (
    <BarChart
      data={bars}
      layout="vertical"
      margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
      barCategoryGap={2}
    >
      <XAxis type="number" domain={[0, max]} hide />
      <YAxis type="category" dataKey="label" hide width={0} axisLine={false} tickLine={false} />
      <Tooltip
        content={ChartTip}
        cursor={{ fill: "rgba(37, 99, 235, 0.07)" }}
        isAnimationActive={false}
        allowEscapeViewBox={{ x: true, y: true }}
        wrapperStyle={{ zIndex: 8, outline: "none", pointerEvents: "none" }}
        contentStyle={{ background: "transparent", border: "none", padding: 0, boxShadow: "none" }}
      />
      <Bar
        dataKey="value"
        barSize={14}
        radius={[4, 4, 4, 4]}
        background={{ fill: "#f3f4f6", radius: 4 }}
        isAnimationActive={false}
      >
        {bars.map((bar, index) => (
          <Cell
            key={bar.label}
            fill={index === emphasis ? EMPHASIS : BAR}
            fillOpacity={hot == null || hot === index ? 1 : 0.45}
          />
        ))}
      </Bar>
    </BarChart>
  );
}

export function Bars({ bars, emphasis }) {
  const host = useRef(null);
  const narrow = useNarrow(host);
  const [hot, setHot] = useState(null);
  const [tipFromLabel, setTipFromLabel] = useState(false);
  const height = bars.length * ROW;
  const max = Math.max(...bars.map((item) => item.value));

  if (narrow) {
    return (
      <div className="bars-host" ref={host}>
        <div className="bars bars-narrow">
          {bars.map((bar, index) => (
            <NarrowBar key={bar.label} bar={bar} max={max} emphasized={index === emphasis} />
          ))}
        </div>
      </div>
    );
  }

  const enterLabel = (index) => {
    setHot(index);
    setTipFromLabel(true);
  };

  return (
    <div className="bars-host" ref={host}>
    <div className="bars bars-wide" onMouseLeave={() => { setHot(null); setTipFromLabel(false); }}>
      <div
        className="bar-plot"
        style={{ gridRow: `1 / span ${bars.length}`, gridColumn: 2, height }}
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const index = Math.min(bars.length - 1, Math.max(0, Math.floor((event.clientY - rect.top) / ROW)));
          setHot((prev) => (prev === index ? prev : index));
          setTipFromLabel(false);
        }}
      >
        <ResponsiveContainer width="100%" height={height} initialDimension={{ width: 320, height }}>
          <BarSeries bars={bars} emphasis={emphasis} hot={hot} />
        </ResponsiveContainer>
      </div>
      {bars.map((bar, index) => (
        <div key={bar.label} style={{ display: "contents" }}>
          <div
            className={"bar-label" + (hot === index ? " is-hot" : "")}
            style={{ gridRow: index + 1, gridColumn: 1 }}
            tabIndex={0}
            onMouseEnter={() => enterLabel(index)}
            onFocus={() => enterLabel(index)}
            onBlur={() => { setHot(null); setTipFromLabel(false); }}
          >
            {bar.label}
          </div>
          <div
            className={"bar-readout" + (hot === index ? " is-hot" : "")}
            style={{ gridRow: index + 1, gridColumn: 3 }}
            onMouseEnter={() => enterLabel(index)}
          >
            <strong>{bar.display ?? bar.value}</strong>
            {bar.meta ? <span className="meta">{bar.meta}</span> : null}
          </div>
        </div>
      ))}
    </div>
      {tipFromLabel && hot != null ? (
        <div className="bar-float-tip" style={{ top: (hot + 1) * ROW + 2 }}>
          <TipBody point={bars[hot]} />
        </div>
      ) : null}
    </div>
  );
}

function NarrowBar({ bar, max, emphasized }) {
  const [hot, setHot] = useState(false);
  const plot = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = plot.current;
    if (!el) return undefined;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className={"bar-block" + (hot ? " is-hot" : "")}
      onMouseEnter={() => setHot(true)}
      onMouseLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
      tabIndex={0}
    >
      <div className="bar-label">{bar.label}</div>
      <div className="bar-line">
        <div className="bar-plot" ref={plot}>
          {width > 0 ? (
            <BarChart
              width={width}
              height={22}
              data={[bar]}
              layout="vertical"
              margin={{ top: 4, right: 0, bottom: 4, left: 0 }}
            >
              <XAxis type="number" domain={[0, max]} hide />
              <YAxis type="category" dataKey="label" hide width={0} />
              <Bar
                dataKey="value"
                fill={emphasized ? EMPHASIS : BAR}
                barSize={14}
                radius={[4, 4, 4, 4]}
                background={{ fill: "#f3f4f6", radius: 4 }}
                isAnimationActive={false}
              />
            </BarChart>
          ) : null}
        </div>
        <div className="bar-readout">
          <strong>{bar.display ?? bar.value}</strong>
          {bar.meta ? <span className="meta">{bar.meta}</span> : null}
        </div>
      </div>
      {hot ? <TipBody point={bar} /> : null}
    </div>
  );
}

export function Columns({ points, emphasis }) {
  const max = Math.max(...points.map((point) => point.value));
  return (
    <div className="cols">
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 460, height: 268 }}>
        <BarChart data={points} margin={{ top: 28, right: 8, left: 8, bottom: 0 }}>
          <XAxis
            dataKey="label"
            tick={{ fill: "#374151", fontSize: 15 }}
            axisLine={{ stroke: "#9ca3af" }}
            tickLine={false}
            interval={0}
          />
          <YAxis hide domain={[0, Math.ceil(max * 1.22)]} />
          <Tooltip
            content={ChartTip}
            cursor={{ fill: "rgba(37, 99, 235, 0.08)" }}
            isAnimationActive={false}
            allowEscapeViewBox={{ x: true, y: true }}
            wrapperStyle={{ zIndex: 8, outline: "none", pointerEvents: "none" }}
            contentStyle={{ background: "transparent", border: "none", padding: 0, boxShadow: "none" }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={72} isAnimationActive={false}>
            {points.map((point, index) => (
              <Cell key={point.label} fill={index === emphasis ? EMPHASIS : BAR} />
            ))}
            <LabelList
              dataKey="display"
              position="top"
              fill="#111827"
              fontSize={15}
              fontWeight={700}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Pie({ parts, total, label }) {
  const [active, setActive] = useState(null);
  const data = parts.map((part, index) => ({
    ...part,
    fill: COLORS[index % COLORS.length],
  }));
  return (
    <div className="pie">
      <div className="pie-chart">
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 220, height: 220 }}>
          <PieChart>
            <RechartsPie
              data={data}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius={64}
              outerRadius={100}
              startAngle={90}
              endAngle={-270}
              stroke="#ffffff"
              strokeWidth={2}
              paddingAngle={0.4}
              isAnimationActive={false}
              onMouseEnter={(_, index) => setActive(index)}
              onMouseLeave={() => setActive(null)}
            >
              {data.map((part, index) => (
                <Cell
                  key={part.label}
                  fill={part.fill}
                  fillOpacity={active == null || active === index ? 1 : 0.4}
                  stroke="#ffffff"
                />
              ))}
            </RechartsPie>
            <Tooltip
              content={ChartTip}
              isAnimationActive={false}
              allowEscapeViewBox={{ x: true, y: true }}
              wrapperStyle={{ zIndex: 8, outline: "none", pointerEvents: "none" }}
              contentStyle={{ background: "transparent", border: "none", padding: 0, boxShadow: "none" }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pie-center">
          <div className="pie-total">{total}</div>
          <div className="pie-unit">{label}</div>
        </div>
      </div>
      <ul className="legend">
        {parts.map((part, index) => (
          <li key={part.label}>
            <button
              type="button"
              className={active === index ? "on" : undefined}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
            >
              <span className="sw" style={{ background: COLORS[index % COLORS.length] }} />
              <span>
                {part.label}: <strong>{part.display ?? part.value}</strong>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Rows({ rows }) {
  return (
    <div className="rows">
      {rows.map((row) => (
        <div className="row" key={row.title}>
          <div className="row-main">
            <div className="rt">{row.title}</div>
            {row.detail ? <div className="rd">{row.detail}</div> : null}
          </div>
          <div className="rm">{row.meta ?? ""}</div>
        </div>
      ))}
    </div>
  );
}

export function LinkCards({ links }) {
  return (
    <ul className="links">
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} target="_blank" rel="noopener noreferrer">
            {link.title}
          </a>{" "}
          <span className="meta">({link.site})</span>
          <br />
          <a className="url" href={link.href} target="_blank" rel="noopener noreferrer">
            {link.href}
          </a>
        </li>
      ))}
    </ul>
  );
}
