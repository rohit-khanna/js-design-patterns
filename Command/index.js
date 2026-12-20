// Command Pattern

//#region  Receiver: knows how to do the actual work
const Calculator = function () {
  var currentValue = 0;

  return {
    add: (x) => (currentValue += x),
    sub: (x) => (currentValue -= x),
    mul: (x) => (currentValue *= x),
    div: (x) => (currentValue /= x),
  };
};
//#endregion

//#region  Commands: wrap a receiver call and its reverse
const Command = function (name, execute, undo) {
  this.name = name;
  this.execute = execute;
  this.undo = undo;
};

const AddCommand = function (calculator, value) {
  return new Command(
    `add ${value}`,
    () => calculator.add(value),
    () => calculator.sub(value)
  );
};
const SubCommand = function (calculator, value) {
  return new Command(
    `subtract ${value}`,
    () => calculator.sub(value),
    () => calculator.add(value)
  );
};
const MulCommand = function (calculator, value) {
  return new Command(
    `multiply ${value}`,
    () => calculator.mul(value),
    () => calculator.div(value)
  );
};
const DivCommand = function (calculator, value) {
  return new Command(
    `divide ${value}`,
    () => calculator.div(value),
    () => calculator.mul(value)
  );
};
//#endregion

//#region  Invoker: runs commands and keeps history, knows nothing about Calculator
const CommandManager = function () {
  var history = [];

  function execute(command) {
    const result = command.execute();
    history.push(command);
    console.log(`Execute: ${command.name}, result: ${result}`);
  }

  function undo() {
    const command = history.pop();
    if (!command) {
      console.log("Nothing to undo");
      return;
    }
    console.log(`Undo: ${command.name}, result: ${command.undo()}`);
  }

  return {
    execute,
    undo,
  };
};
//#endregion

// Client
const calculator = new Calculator();
const commandManager = new CommandManager();

commandManager.execute(new AddCommand(calculator, 5)); // 5
commandManager.execute(new SubCommand(calculator, 2)); // 3
commandManager.execute(new MulCommand(calculator, 10)); // 30
commandManager.execute(new DivCommand(calculator, 6)); // 5

commandManager.undo(); // 30
commandManager.undo(); // 3
