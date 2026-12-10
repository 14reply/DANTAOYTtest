/**
 * ClassCodex - A clean, zero-dependency JavaScript utility for managing
 * classes, CSS class tokens, state flags, and reactive style bindings.
 */
class ClassCodex {
  /**
   * @param {HTMLElement|Element|null} [target=null] Optional DOM element to bind to.
   * @param {Object} [options={}]
   * @param {string} [options.prefix=""] Optional prefix automatically applied to class names.
   */
  constructor(target = null, options = {}) {
    this.target = target;
    this.prefix = typeof options.prefix === "string" ? options.prefix : "";
    this._stateClasses = new Map();
    this._listeners = new Set();
  }

  /**
   * Formats a class token with the configured prefix (if not already prefixed).
   * @param {string} token
   * @returns {string}
   */
  format(token) {
    if (typeof token !== "string") return "";
    const trimmed = token.trim();
    if (!trimmed) return "";
    if (!this.prefix || trimmed.startsWith(this.prefix)) {
      return trimmed;
    }
    return `${this.prefix}${trimmed}`;
  }

  /**
   * Normalizes variadic arguments (strings, arrays, objects, sets) into a flat list of formatted tokens.
   * @param {...(string|string[]|Set<string>|Record<string, boolean>)} inputs
   * @returns {string[]}
   */
  resolve(...inputs) {
    const tokens = new Set();

    const visit = (item) => {
      if (!item) return;

      if (typeof item === "string") {
        item
          .split(/\s+/)
          .map((t) => this.format(t))
          .filter(Boolean)
          .forEach((t) => tokens.add(t));
        return;
      }

      if (Array.isArray(item) || item instanceof Set) {
        for (const entry of item) visit(entry);
        return;
      }

      if (typeof item === "object") {
        for (const [key, enabled] of Object.entries(item)) {
          if (Boolean(enabled)) {
            const formatted = this.format(key);
            if (formatted) tokens.add(formatted);
          }
        }
      }
    };

    for (const input of inputs) visit(input);
    return Array.from(tokens);
  }

  /**
   * Combines class inputs into a single space-separated class string (clsx/classnames style).
   * @param {...(string|string[]|Set<string>|Record<string, boolean>)} inputs
   * @returns {string}
   */
  cx(...inputs) {
    return this.resolve(...inputs).join(" ");
  }

  /**
   * Binds or updates the target DOM element.
   * @param {HTMLElement|Element|null} element
   * @returns {this}
   */
  bind(element) {
    this.target = element;
    return this;
  }

  /**
   * Adds one or more classes to the bound target element.
   * @param {...(string|string[]|Set<string>|Record<string, boolean>)} inputs
   * @returns {this}
   */
  add(...inputs) {
    if (!this.target?.classList) return this;
    const tokens = this.resolve(...inputs);
    if (tokens.length > 0) {
      this.target.classList.add(...tokens);
      this._emit("add", tokens);
    }
    return this;
  }

  /**
   * Removes one or more classes from the bound target element.
   * @param {...(string|string[]|Set<string>|Record<string, boolean>)} inputs
   * @returns {this}
   */
  remove(...inputs) {
    if (!this.target?.classList) return this;
    const tokens = this.resolve(...inputs);
    if (tokens.length > 0) {
      this.target.classList.remove(...tokens);
      this._emit("remove", tokens);
    }
    return this;
  }

  /**
   * Toggles a class on the bound target element, optionally forcing a boolean state.
   * @param {string} token
   * @param {boolean} [force]
   * @returns {boolean} Resulting presence of the class on the target.
   */
  toggle(token, force) {
    const formatted = this.format(token);
    if (!formatted || !this.target?.classList) return false;
    const result =
      typeof force === "boolean"
        ? this.target.classList.toggle(formatted, force)
        : this.target.classList.toggle(formatted);
    this._emit("toggle", [formatted], { active: result });
    return result;
  }

  /**
   * Checks whether the bound target element has a given class.
   * @param {string} token
   * @returns {boolean}
   */
  has(token) {
    const formatted = this.format(token);
    if (!formatted || !this.target?.classList) return false;
    return this.target.classList.contains(formatted);
  }

  /**
   * Sets a named state group so only one class from that group is active at a time.
   * Useful for variants, themes, or statuses (e.g. setVariant("status", "loading")).
   * @param {string} group
   * @param {string|null|undefined} activeToken
   * @returns {this}
   */
  setState(group, activeToken) {
    if (!group) return this;
    const previous = this._stateClasses.get(group);
    const next = activeToken ? this.format(activeToken) : null;

    if (previous && previous !== next && this.target?.classList) {
      this.target.classList.remove(previous);
    }

    if (next) {
      this._stateClasses.set(group, next);
      if (this.target?.classList) {
        this.target.classList.add(next);
      }
    } else {
      this._stateClasses.delete(group);
    }

    this._emit("state", next ? [next] : [], { group, previous, next });
    return this;
  }

  /**
   * Synchronizes a conditional map of `{ [className]: boolean }` against the target element.
   * Classes with truthy values are added; falsy values are removed.
   * @param {Record<string, boolean>} map
   * @returns {this}
   */
  sync(map) {
    if (!map || typeof map !== "object" || !this.target?.classList) {
      return this;
    }

    const added = [];
    const removed = [];

    for (const [rawKey, condition] of Object.entries(map)) {
      const token = this.format(rawKey);
      if (!token) continue;

      if (Boolean(condition)) {
        if (!this.target.classList.contains(token)) {
          this.target.classList.add(token);
          added.push(token);
        }
      } else if (this.target.classList.contains(token)) {
        this.target.classList.remove(token);
        removed.push(token);
      }
    }

    if (added.length > 0 || removed.length > 0) {
      this._emit("sync", [...added, ...removed], { added, removed });
    }

    return this;
  }

  /**
   * Subscribes to class change events on this instance.
   * @param {(event: { type: string, tokens: string[], meta: Object }) => void} callback
   * @returns {() => void} Unsubscribe function.
   */
  onChange(callback) {
    if (typeof callback !== "function") return () => {};
    this._listeners.add(callback);
    return () => this._listeners.delete(callback);
  }

  /**
   * Internal event dispatcher.
   * @private
   */
  _emit(type, tokens, meta = {}) {
    const payload = { type, tokens, meta };
    for (const listener of this._listeners) {
      listener(payload);
    }
  }
}

// Support CommonJS, ES Modules, and browser globals seamlessly
if (typeof module !== "undefined" && module.exports) {
  module.exports = { ClassCodex };
}
if (typeof window !== "undefined") {
  window.ClassCodex = ClassCodex;
}
export { ClassCodex };
