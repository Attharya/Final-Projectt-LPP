
# Entity Relationship Diagram (ERD)
## Line Balancing Tycoon

Diagram berikut menggambarkan struktur database aplikasi.

```mermaid
erDiagram

    PRODUCTION_CASES ||--o{ TASKS : memiliki

    PRODUCTION_CASES {
        INTEGER id PK
        STRING title
        TEXT description
        FLOAT cycleTime
        DATETIME createdAt
        DATETIME updatedAt
    }

    TASKS {
        INTEGER id PK
        STRING code
        STRING name
        FLOAT duration
        STRING predecessors
        INTEGER productionCaseId FK
        DATETIME createdAt
        DATETIME updatedAt
    }
```
