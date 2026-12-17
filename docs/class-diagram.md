
# Class Diagram
## Line Balancing Tycoon

Diagram ini menggambarkan penerapan Object-Oriented Programming (OOP).

```mermaid
classDiagram

    class WorkElement {
        +id
        +code
        +name
        +duration
        +predecessors
        +calculatePositionalWeight(successorDurations)
        +isReady(assignedCodes)
        +getTypeLabel()
    }

    class AssemblyTask {
        +category
        +getTypeLabel()
    }

    class Workstation {
        +number
        +cycleTime
        +tasks
        +totalTime
        +canAdd(task)
        +addTask(task)
        +getIdleTime()
        +getUtilization()
    }

    WorkElement <|-- AssemblyTask

    Workstation "1" o-- "0..*" AssemblyTask : menampung
```