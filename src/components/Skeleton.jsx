import "../css/skeleton.css";

/**
 * Универсальный скелетон с анимированным градиентом.
 *
 * @param {string}  variant   - "text" | "title" | "circle" | "rect" | "card"
 * @param {string}  width     - любое CSS-значение (например "100%", "120px")
 * @param {string}  height    - любое CSS-значение
 * @param {number}  lines     - количество строк для variant="text"
 * @param {string}  radius    - border-radius (переопределяет дефолт варианта)
 * @param {string}  className - доп. классы
 * @param {object}  style     - инлайн-стили (мержатся последними)
 */
function Skeleton({
  variant = "rect",
  width,
  height,
  lines = 1,
  radius,
  className = "",
  style,
  ...rest
}) {
  const baseClass = `skeleton skeleton--${variant} ${className}`.trim();
  const inlineStyle = {
    ...(width !== undefined && { width }),
    ...(height !== undefined && { height }),
    ...(radius !== undefined && { borderRadius: radius }),
    ...style,
  };

  // Многострочный текст
  if (variant === "text" && lines > 1) {
    return (
      <div className={`skeleton-group ${className}`.trim()} {...rest}>
        {Array.from({ length: lines }).map((_, i) => (
          <span
            key={i}
            className="skeleton skeleton--text"
            style={{
              ...inlineStyle,
              width: i === lines - 1 ? "60%" : inlineStyle.width ?? "100%",
            }}
          />
        ))}
      </div>
    );
  }

  // Карточка-заглушка (картинка + строки)
  if (variant === "card") {
    return (
      <div
        className={`skeleton-card ${className}`.trim()}
        style={inlineStyle}
        {...rest}
      >
        <span className="skeleton skeleton--rect skeleton-card__media" />
        <div className="skeleton-card__body">
          <span className="skeleton skeleton--title" />
          <span className="skeleton skeleton--text" />
          <span className="skeleton skeleton--text" style={{ width: "70%" }} />
        </div>
      </div>
    );
  }

  return <span className={baseClass} style={inlineStyle} {...rest} />;
}

export default Skeleton;


  /* // Одна строка текста
      <Skeleton variant="text" width="180px" />
      // Три строки (последняя короче)
      <Skeleton variant="text" lines={3} />
      // Круглый аватар
      <Skeleton variant="circle" width="56px" height="56px" />
      // Прямоугольник (картинка)
      <Skeleton variant="rect" height="220px" radius="12px" />
      // Заглушка карточки товара
      <Skeleton variant="card" /> */

