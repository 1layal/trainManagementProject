const assert = require("node:assert/strict");

function authenticateUser(role, isAuthenticated) {
  if (!isAuthenticated) return { allowed: false, message: "Unauthorized access" };
  return { allowed: true, role };
}

function loadTrainData(id, trains) {
  const train = trains.find((t) => t.id === id);
  if (!train) return { ok: false, message: `No train found with ID ${id}` };
  return { ok: true, train };
}

function addPassenger(passenger, existingIds) {
  if (!passenger.name || !passenger.id) {
    return { ok: false, message: "Missing required fields" };
  }
  if (existingIds.includes(passenger.id)) {
    return { ok: false, message: "Duplicate passenger ID" };
  }
  if (!passenger.email || !passenger.email.includes("@")) {
    return { ok: false, message: "Invalid email format" };
  }
  if (!passenger.phone || !/^\d+$/.test(passenger.phone)) {
    return { ok: false, message: "Invalid phone number" };
  }
  return { ok: true, message: "Passenger registered successfully!" };
}

function bookTicket(train, passengerId) {
  if (!train || train.seats <= 0) {
    return { booked: false, message: "No available seats" };
  }
  return { booked: true, passengerId, trainId: train.id };
}

// 1. Authentication test
assert.equal(authenticateUser("staff", true).allowed, true);
assert.equal(authenticateUser("staff", false).allowed, false);

// 2. Train management test
const trains = [{ id: "101", name: "Express", number: "101", seats: 120 }];
assert.equal(loadTrainData("101", trains).ok, true);
assert.equal(loadTrainData("999", trains).ok, false);

// 3. Passenger management test
assert.equal(
  addPassenger(
    { name: "Renad Test", id: "P-1002", email: "renad@test.com", phone: "0500000000" },
    ["P-1001"]
  ).ok,
  true
);
assert.equal(
  addPassenger(
    { name: "Renad Test", id: "P-1001", email: "renad@test.com", phone: "0500000000" },
    ["P-1001"]
  ).ok,
  false
);

// 4. Ticket booking test
assert.equal(bookTicket(trains[0], "P-1002").booked, true);
assert.equal(bookTicket({ id: "102", seats: 0 }, "P-1002").booked, false);

console.log("All functional tests for Train Management System passed!");
