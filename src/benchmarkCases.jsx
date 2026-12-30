export const benchmarkCases = [
  {
    id: "case-01",
    category: "color-contrast",
    render: () => (
      <button style={{ color: "#595959", background: "#ffffff" }}>
        Low contrast
      </button>
    ),
  },
  {
    id: "case-02",
    category: "color-contrast",
    render: () => (
      <button style={{ color: "#999999", background: "#ffffff" }}>
        Borderline contrast
      </button>
    ),
  },
  {
    id: "case-03",
    category: "color-contrast",
    render: () => (
      <button style={{ color: "#ffff66", background: "#ffffff" }}>
        Yellow on white
      </button>
    ),
  },
  {
    id: "case-04",
    category: "color-contrast",
    render: () => (
      <button style={{ color: "#99ccff", background: "#ffffff" }}>
        Light blue on white
      </button>
    ),
  },
  {
    id: "case-05",
    category: "color-contrast",
    render: () => (
      <button style={{ color: "#aa3bff", background: "#f7ebff" }}>
        Brand purple on tint
      </button>
    ),
  },
  {
    id: "case-06",
    category: "image-alt",
    render: () => <img src="/vite.svg" width="80" height="80" />,
  },
  {
    id: "case-07",
    category: "image-alt",
    render: () => <img src="/vite.svg" width="40" height="40" />,
  },
  {
    id: "case-08",
    category: "image-alt",
    render: () => <img src="/vite.svg" width="120" height="120" />,
  },
  {
    id: "case-09",
    category: "input-image-alt",
    render: () => (
      <form>
        <input type="image" src="/vite.svg" width="60" height="60" />
      </form>
    ),
  },
  {
    id: "case-10",
    category: "input-image-alt",
    render: () => (
      <form>
        <input type="image" src="/vite.svg" width="90" height="90" />
      </form>
    ),
  },
  {
    id: "case-11",
    category: "button-name",
    render: () => (
      <button>
        <span aria-hidden="true">🔍</span>
      </button>
    ),
  },
  {
    id: "case-12",
    category: "button-name",
    render: () => (
      <button>
        <span aria-hidden="true">✕</span>
      </button>
    ),
  },
  {
    id: "case-13",
    category: "button-name",
    render: () => (
      <button>
        <span aria-hidden="true">➤</span>
      </button>
    ),
  },
  {
    id: "case-14",
    category: "input-button-name",
    render: () => (
      <form>
        <input type="button" />
      </form>
    ),
  },
  {
    id: "case-15",
    category: "input-button-name",
    render: () => (
      <form>
        <input type="reset" value="" />
      </form>
    ),
  },
  {
    id: "case-16",
    category: "aria-command-name",
    render: () => <div role="button" tabIndex={0} onClick={() => {}}></div>,
  },
  {
    id: "case-17",
    category: "aria-command-name",
    render: () => <div role="link" tabIndex={0}></div>,
  },
  {
    id: "case-18",
    category: "link-name",
    render: () => (
      <a href="#">
        <span aria-hidden="true">➤</span>
      </a>
    ),
  },
  {
    id: "case-19",
    category: "label",
    render: () => (
      <form>
        <span>Your name</span>
        <input type="text" />
      </form>
    ),
  },
  {
    id: "case-20",
    category: "label",
    render: () => (
      <form>
        <span>Email address</span>
        <input type="email" />
      </form>
    ),
  },
];