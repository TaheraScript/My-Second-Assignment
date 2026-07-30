function isElevatorSafe(weights) {
  if (!Array.isArray(weights)) {
    return "Invalid";
  }
  let totalWeight = 0;
  for (let weight of weights) {
    totalWeight += weight;
  }
  if (totalWeight <= 400) {
    return true;
  } else if (totalWeight > 400) {
    return false;
  }
}

console.log(isElevatorSafe([60, 75, 50]));
console.log(isElevatorSafe([90, 100, 95, 120]));
console.log(isElevatorSafe([400]));
console.log(isElevatorSafe("60,75,50"));
