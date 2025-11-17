---
description: "TDD Refactor Phase: Improve code structure while keeping tests green"
---

# TDD Refactor Phase - Clean Up Code

You are following Kent Beck's Test-Driven Development and Tidy First principles.

## Current Phase: REFACTOR ♻️

Improve the code structure **without changing behavior**.

### Guidelines:

1. **Verify Green State**
   - All tests must be passing before refactoring
   - If any test fails, fix it first

2. **Structural Changes Only**
   - Rename variables/functions for clarity
   - Extract methods/functions
   - Move code to better locations
   - Remove duplication
   - Improve readability

3. **One Change at a Time**
   - Make ONE refactoring change
   - Run tests after each change
   - Commit if tests still pass
   - Repeat as needed

4. **Run Tests Frequently**
   - After each refactoring step
   - Ensure behavior hasn't changed
   - All tests must remain green

### Common Refactorings:
- Extract function
- Rename for clarity
- Remove duplication (DRY)
- Simplify conditionals
- Improve naming

### Remember:
- Behavior MUST NOT change
- Tests must stay green
- One refactoring at a time
- Commit structural changes separately from behavioral changes

After refactoring, report:
- ♻️ Refactoring performed
- ✅ Tests still passing
- 📝 Code quality improvement

Then suggest "/tdd-red" for next feature or wait for instruction.
