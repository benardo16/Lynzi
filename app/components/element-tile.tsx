import type { Element } from "~/lib/content";

type Props = {
  el: Element;
  size?: "lg" | "md";
  /** Show the ore name under the element name. */
  showOre?: boolean;
  className?: string;
};

/** A periodic-table tile: atomic number, symbol, name and standard atomic weight. */
export function ElementTile({
  el,
  size = "md",
  showOre = false,
  className = "",
}: Props) {
  return (
    <div className={`tile tile-${size} ${className}`.trim()}>
      <span className="tile-num">{el.num}</span>
      <span className="tile-sym" aria-hidden="true">
        {el.sym}
      </span>
      <span className="tile-name">
        {el.name}
        {showOre && <span className="tile-ore">{el.ore}</span>}
      </span>
      <span className="tile-weight">{el.weight}</span>
    </div>
  );
}
