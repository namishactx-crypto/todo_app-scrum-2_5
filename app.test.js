const { validateTask, sanitizeText, addTask, createTaskElement } = require("./app");

describe("validateTask", () => {
  test("returns true for a normal non-empty string", () => {
    expect(validateTask("Buy milk")).toBe(true);
  });

  test("returns true for a single character", () => {
    expect(validateTask("x")).toBe(true);
  });

  test("returns false for an empty string", () => {
    expect(validateTask("")).toBe(false);
  });

  test("returns false for a whitespace-only string", () => {
    expect(validateTask("   ")).toBe(false);
  });

  test("returns true for a string with surrounding whitespace but non-empty content", () => {
    expect(validateTask("  hello  ")).toBe(true);
  });
});

describe("sanitizeText", () => {
  test("trims leading and trailing whitespace", () => {
    expect(sanitizeText("  hello  ")).toBe("hello");
  });

  test("returns an empty string for whitespace-only input", () => {
    expect(sanitizeText("   ")).toBe("");
  });

  test("leaves already-clean text unchanged", () => {
    expect(sanitizeText("clean text")).toBe("clean text");
  });

  test("trims tabs and newlines", () => {
    expect(sanitizeText("\t task \n")).toBe("task");
  });
});

describe("addTask", () => {
  let ul;
  beforeEach(() => {
    ul = document.createElement("ul");
  });

  test("returns true and appends one item for valid text", () => {
    const result = addTask(ul, "New task");
    expect(result).toBe(true);
    expect(ul.querySelectorAll(".task-item").length).toBe(1);
  });

  test("stores the sanitized text in the task span", () => {
    addTask(ul, "  trimmed  ");
    expect(ul.querySelector(".task-text").textContent).toBe("trimmed");
  });

  test("returns false and adds nothing for an empty string", () => {
    const result = addTask(ul, "");
    expect(result).toBe(false);
    expect(ul.children.length).toBe(0);
  });

  test("returns false and adds nothing for a whitespace-only string", () => {
    const result = addTask(ul, "   ");
    expect(result).toBe(false);
    expect(ul.children.length).toBe(0);
  });

  test("clicking the delete button removes the task from the list", () => {
    addTask(ul, "Task to delete");
    expect(ul.children.length).toBe(1);
    ul.querySelector(".delete-btn").click();
    expect(ul.children.length).toBe(0);
  });

  test("can add multiple tasks independently", () => {
    addTask(ul, "Task A");
    addTask(ul, "Task B");
    addTask(ul, "Task C");
    const texts = Array.from(ul.querySelectorAll(".task-text")).map(
      (el) => el.textContent
    );
    expect(texts).toEqual(["Task A", "Task B", "Task C"]);
  });
});

describe("createTaskElement", () => {
  test("returns an <li> with class task-item", () => {
    const li = createTaskElement("Test", () => {});
    expect(li.tagName).toBe("LI");
    expect(li.classList.contains("task-item")).toBe(true);
  });

  test("contains a span with the provided text", () => {
    const li = createTaskElement("Hello", () => {});
    const span = li.querySelector(".task-text");
    expect(span).not.toBeNull();
    expect(span.textContent).toBe("Hello");
  });

  test("contains a delete button with correct aria-label", () => {
    const li = createTaskElement("Hello", () => {});
    const btn = li.querySelector(".delete-btn");
    expect(btn).not.toBeNull();
    expect(btn.getAttribute("aria-label")).toBe("Delete task");
  });

  test("calls the onDelete callback when the button is clicked", () => {
    const onDelete = jest.fn();
    const li = createTaskElement("Hello", onDelete);
    li.querySelector(".delete-btn").click();
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
