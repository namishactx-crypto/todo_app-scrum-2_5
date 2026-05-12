# Architecture

## Overview

A fully client-side Todo application with no backend or persistent storage. All state lives in the DOM for the session lifetime.

## File Structure

| File | Role |
|---|---|
| `index.html` | Shell — declares semantic structure, links CSS and JS |
| `style.css` | Presentation layer — layout, typography, animations |
| `app.js` | Logic layer — task creation, validation, DOM mutation |

## Data Flow

User input is validated, sanitised, and converted into a DOM node. Deletion is handled by a closure that holds a reference to the specific `<li>` node, allowing O(1) removal without maintaining a separate data array.

## Key Design Decisions

- **DOM as state** — tasks are stored as `<li>` elements; no shadow data structure is needed for this scope.
- **Closure-based deletion** — each delete button captures its own `<li>` reference at creation time, avoiding index tracking bugs.
- **No framework** — requirements are simple enough that vanilla JS is the appropriate choice; a framework would add complexity with no benefit.

## Component Diagram

```mermaid
flowchart TD
    User([User])

    subgraph Browser
        HTML[index.html\nDOM Shell]
        CSS[style.css\nPresentation]
        JS[app.js\nLogic]

        subgraph JS
            validateTask["validateTask(text)"]
            sanitizeText["sanitizeText(text)"]
            createTaskElement["createTaskElement(text, onDelete)"]
            addTask["addTask(taskList, text)"]
            init["init()\nWires DOM events"]
        end
    end

    User -->|types + clicks Add / presses Enter| init
    init --> addTask
    addTask --> validateTask
    addTask --> sanitizeText
    addTask --> createTaskElement
    createTaskElement -->|appends <li>| HTML
    User -->|clicks ✕| createTaskElement
    createTaskElement -->|removes <li>| HTML
    HTML --> CSS
```

## Sequence: Adding a Task

```mermaid
sequenceDiagram
    actor U as User
    participant I as Input field
    participant JS as app.js
    participant DOM as Task List (DOM)

    U->>I: Types task text
    U->>JS: Clicks Add (or presses Enter)
    JS->>JS: sanitizeText(input.value)
    JS->>JS: validateTask(sanitized)
    alt text is empty
        JS-->>I: Show error message
    else text is valid
        JS->>DOM: createElement + appendChild
        JS-->>I: Clear input
    end
```

## Sequence: Deleting a Task

```mermaid
sequenceDiagram
    actor U as User
    participant BTN as Delete Button
    participant DOM as Task List (DOM)

    U->>BTN: Clicks ✕
    BTN->>DOM: taskList.removeChild(li)
    DOM-->>U: Task disappears instantly
```
