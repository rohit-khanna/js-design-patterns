# Command Pattern

This is one of the Behavioral Design Pattern.

It encapsulates actions as objects. Command objects allow for loosely coupled systems by separating the objects that issue a request from the objects that actually process the request. These requests are called events and the code that processes the requests are called event handlers.

**participants**:

- _Client_: creates the commands and passes them to the invoker
- _Receiver_ (`Calculator`): knows how to carry out the operation associated with the command
- _Command_ (`AddCommand`, `SubCommand`, ...): maintains information about the action to be taken
- _Invoker_ (`CommandManager`): asks to carry out the request, and keeps history for `undo()`

**Pattern Name**: Command

**Description**: A way in which the system objects are segregated as the one's issuing commands and the one's executing commands.

**Implementation**:

```mermaid
classDiagram
    class CommandManager {
        <<Invoker>>
        -history
        +execute(command)
        +undo()
    }
    class Command {
        +name
        +execute()
        +undo()
    }
    class Calculator {
        <<Receiver>>
        -currentValue
        +add(x)
        +sub(x)
        +mul(x)
        +div(x)
    }
    CommandManager o-- Command : keeps history
    AddCommand ..> Command : creates
    SubCommand ..> Command : creates
    MulCommand ..> Command : creates
    DivCommand ..> Command : creates
    Command --> Calculator : calls
```

**Example**:

_ReactJS: Redux-thunk_: They have `action`, `thunk`, `dispatch` and `reducer`.

`thunk`(**Invoker**) Issues an `action`(**Command** with some `action.type`) using `dispatch`(_execute()_) which is handled by `reducer`(**Receiver**)

## Command to run : `node index.js`
