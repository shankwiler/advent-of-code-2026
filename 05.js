// part one
(() => {
  const text = document.querySelector("pre").innerText.trim();

  const commands = Array.from(
    text.matchAll(/\[(.+?)\]/g).map((match) => match[1]),
  );

  const runCommand = (value, command) => {
    if (command.startsWith("*")) {
      return value * parseInt(command[1]);
    }

    if (command.startsWith("/")) {
      return Math.floor(value / parseInt(command[1]));
    }

    if (command.includes("->")) {
      const [oldNum, newNum] = command.split("->");
      return parseInt(String(value).replaceAll(oldNum, newNum));
    }

    if (command === "oct") {
      return parseInt(value.toString(8));
    }

    if (command === "bksp") {
      return Math.floor(value / 10);
    }

    const parsedCommand = parseInt(command);

    if (Number.isNaN(parsedCommand)) {
      throw new Error("bad command: " + command);
    }

    if (value === 0) {
      return parsedCommand;
    }

    return value * 10 + parsedCommand;
  };

  const seen = new Set([0]);

  for (let depth = 0; depth < 3; depth++) {
    const toAdd = new Set();
    for (const command of commands) {
      for (const value of seen) {
        toAdd.add(runCommand(value, command));
      }
    }
    for (const value of toAdd) {
      seen.add(value);
    }
  }

  return Math.sumPrecise(seen);
})();

// part two
(() => {
  const text = document.querySelector("pre").innerText.trim();

  const commands = Array.from(
    text.matchAll(/\[(.+?)\]/g).map((match) => match[1]),
  );

  const runCommand = (value, command) => {
    if (command.startsWith("*")) {
      return value * parseInt(command[1]);
    }

    if (command.startsWith("/")) {
      return Math.floor(value / parseInt(command[1]));
    }

    if (command.includes("->")) {
      const [oldNum, newNum] = command.split("->");
      return parseInt(String(value).replaceAll(oldNum, newNum));
    }

    if (command === "oct") {
      return parseInt(value.toString(8));
    }

    if (command === "bksp") {
      return Math.floor(value / 10);
    }

    const parsedCommand = parseInt(command);

    if (Number.isNaN(parsedCommand)) {
      throw new Error("bad command: " + command);
    }

    if (value === 0) {
      return parsedCommand;
    }

    return value * 10 + parsedCommand;
  };

  const searched = new Set();

  const recurse = (value) => {
    if (searched.has(value)) {
      return;
    }

    searched.add(value);

    for (const command of commands) {
      const newValue = runCommand(value, command);
      if (newValue < 10_000) {
        recurse(newValue);
      }
    }
  };

  recurse(0);

  return Math.sumPrecise(searched);
})();
