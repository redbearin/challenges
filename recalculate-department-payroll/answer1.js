"use strict";

const assert = require("assert").strict;

const recalculatePayroll = (departments, targetId) => {
  const idx = departments.findIndex(department => department.id === targetId);
  if (idx === -1) {
    return [...departments];
  }
  const department = departments[idx];
  let ttlSalary = 0;
  let ttlBonus = 0;
  let ttlActiveEmployees = 0;
  for (const employee of department.employees) {
    if (employee.active) {
      ttlSalary += employee.salary;
      ttlBonus += employee.bonus;
      ttlActiveEmployees++;
    } 
  };

  if (ttlSalary === department.payroll.totalSalary &&
      ttlBonus === department.payroll.totalBonus &&
      ttlActiveEmployees === department.payroll.employeeCount
  ) {
    return [...departments];
  }
  return departments.with(idx, {
    ...department,
    payroll: {
      ...department.payroll,
      totalSalary: ttlSalary,
      totalBonus: ttlBonus,
      employeeCount: ttlActiveEmployees
    }
  });
};

const departments = [
  {
    id: 101,
    name: "Engineering",
    employees: [
      {
        name: "Alice",
        salary: 80000,
        bonus: 5000,
        active: true
      },
      {
        name: "Bob",
        salary: 60000,
        bonus: 3000,
        active: true
      },
      {
        name: "Charlie",
        salary: 70000,
        bonus: 4000,
        active: false
      }
    ],
    payroll: {
      totalSalary: 0,
      totalBonus: 0,
      employeeCount: 0,
      currency: "USD"
    }
  },
  {
    id: 102,
    name: "Marketing",
    employees: [
      {
        name: "Diana",
        salary: 50000,
        bonus: 2000,
        active: true
      }
    ],
    payroll: {
      totalSalary: 50000,
      totalBonus: 2000,
      employeeCount: 1,
      currency: "USD"
    }
  },
  {
    id: 103,
    name: "Support",
    location: "Remote",
    employees: [],
    payroll: {
      totalSalary: 40000,
      totalBonus: 1000,
      employeeCount: 1,
      currency: "USD"
    }
  }
];

const targetId = 102;

console.log(recalculatePayroll(departments, targetId));

const snapshot = structuredClone(departments);

// 1. Correct payroll calculation
const result = recalculatePayroll(departments, 101);

assert.strictEqual(result[0].payroll.totalSalary, 140000);
assert.strictEqual(result[0].payroll.totalBonus, 8000);
assert.strictEqual(result[0].payroll.employeeCount, 2);
assert.notStrictEqual(result, departments);
assert.strictEqual(result.length, departments.length);

console.log("Payroll calculation passed!");

// 2. Updated object references
assert.notStrictEqual(result[0], departments[0]);
assert.notStrictEqual(
  result[0].payroll,
  departments[0].payroll
);

console.log("Updated references passed!");

// 3. Employees array retains its reference
assert.strictEqual(
  result[0].employees,
  departments[0].employees
);

console.log("Employees reference passed!");

// 4. Unchanged departments retain references
assert.strictEqual(result[1], departments[1]);
assert.strictEqual(result[2], departments[2]);

console.log("Unchanged references passed!");

// Helper for unchanged results
const assertUnchanged = (data, targetId) => {
  const unchanged = recalculatePayroll(data, targetId);

  assert.notStrictEqual(unchanged, data);
  assert.strictEqual(unchanged.length, data.length);

  data.forEach((department, index) => {
    assert.strictEqual(unchanged[index], department);
  });
};

// 5. Already correct payroll
assertUnchanged(departments, 102);

console.log("Already correct payroll passed!");

// 6. Empty employees array
const empty = recalculatePayroll(departments, 103);

assert.strictEqual(empty[2].payroll.totalSalary, 0);
assert.strictEqual(empty[2].payroll.totalBonus, 0);
assert.strictEqual(empty[2].payroll.employeeCount, 0);
assert.strictEqual(empty[2].location, "Remote");
assert.notStrictEqual(empty[2], departments[2]);
assert.notStrictEqual(
  empty[2].payroll,
  departments[2].payroll
);
assert.strictEqual(
  empty[2].employees,
  departments[2].employees
);

console.log("Empty employees passed!");

// 7. Missing department
assertUnchanged(departments, 999);

console.log("Missing department passed!");

// 8. Empty departments array
assertUnchanged([], 101);

console.log("Empty departments passed!");

// 9. All employees inactive
const inactive = [{
  id: 201,
  employees: [
    {
      salary: 60000,
      bonus: 3000,
      active: false
    },
    {
      salary: 40000,
      bonus: 2000,
      active: false
    }
  ],
  payroll: {
    totalSalary: 100000,
    totalBonus: 5000,
    employeeCount: 2,
    currency: "USD"
  }
}];

const inactiveResult = recalculatePayroll(inactive, 201);

assert.deepStrictEqual(inactiveResult[0].payroll, {
  totalSalary: 0,
  totalBonus: 0,
  employeeCount: 0,
  currency: "USD"
});

console.log("Inactive employees passed!");

// 10. Only one payroll property needs updating
const correctPayroll = {
  totalSalary: 30000,
  totalBonus: 1000,
  employeeCount: 1,
  currency: "USD"
};

for (const property of [
  "totalSalary",
  "totalBonus",
  "employeeCount"
]) {
  const partial = [{
    id: 301,
    employees: [{
      salary: 30000,
      bonus: 1000,
      active: true
    }],
    payroll: {
      ...correctPayroll,
      [property]: 0
    }
  }];

  const partialResult = recalculatePayroll(partial, 301);

  assert.deepStrictEqual(
    partialResult[0].payroll,
    correctPayroll
  );

  assert.notStrictEqual(partialResult[0], partial[0]);
  assert.notStrictEqual(
    partialResult[0].payroll,
    partial[0].payroll
  );
}

console.log("Individual payroll changes passed!");

// 11. Active employee with zero salary and bonus
const zero = [{
  id: 401,
  employees: [{
    salary: 0,
    bonus: 0,
    active: true
  }],
  payroll: {
    totalSalary: 0,
    totalBonus: 0,
    employeeCount: 0,
    currency: "USD"
  }
}];

assert.deepStrictEqual(
  recalculatePayroll(zero, 401)[0].payroll,
  {
    totalSalary: 0,
    totalBonus: 0,
    employeeCount: 1,
    currency: "USD"
  }
);

console.log("Zero salary and bonus passed!");

// 12. Unexpected properties preserved
const extras = [{
  id: 501,
  remote: true,
  employees: [{
    name: "Sam",
    salary: 45000,
    bonus: 2500,
    active: true,
    role: "Analyst"
  }],
  payroll: {
    totalSalary: 0,
    totalBonus: 0,
    employeeCount: 0,
    currency: "USD",
    frequency: "Monthly"
  }
}];

const extrasSnapshot = structuredClone(extras);
const extraResult = recalculatePayroll(extras, 501);

assert.deepStrictEqual(extraResult, [{
  id: 501,
  remote: true,
  employees: [{
    name: "Sam",
    salary: 45000,
    bonus: 2500,
    active: true,
    role: "Analyst"
  }],
  payroll: {
    totalSalary: 45000,
    totalBonus: 2500,
    employeeCount: 1,
    currency: "USD",
    frequency: "Monthly"
  }
}]);

assert.strictEqual(
  extraResult[0].employees,
  extras[0].employees
);

assert.deepStrictEqual(extras, extrasSnapshot);

console.log("Unexpected properties passed!");

// 13. Existing payroll properties preserved
assert.strictEqual(result[0].payroll.currency, "USD");
assert.strictEqual(result[0].name, "Engineering");

console.log("Property preservation passed!");

// 14. Repeated recalculation
const repeated = recalculatePayroll(result, 101);

assert.notStrictEqual(repeated, result);
assert.strictEqual(repeated[0], result[0]);

console.log("Repeated recalculation passed!");

// 15. Original data remains unchanged
assert.deepStrictEqual(departments, snapshot);

console.log("Immutability passed!");

console.log("\nAll 15 test groups passed!");
