---
description: "TDD Full Cycle: Complete Red-Green-Refactor cycle for next feature"
---

# TDD Full Cycle - Red → Green → Refactor

Execute a complete TDD cycle following Kent Beck's methodology.

## Workflow:

### 🔴 RED Phase
1. Review plan.md for next unchecked test
2. Write the simplest failing test
3. Run test to confirm failure
4. Report failure message

### 🟢 GREEN Phase
1. Write minimum code to pass the test
2. Run test to verify it passes
3. Ensure no other tests broke
4. Report success

### ♻️ REFACTOR Phase
1. Identify code smells or duplication
2. Make structural improvements one at a time
3. Run tests after each change
4. Commit when appropriate

### 📝 COMMIT
1. Verify all tests pass
2. Check no compiler/linter warnings
3. Commit with clear message:
   - "refactor: [description]" for structural changes
   - "feat: [description]" for behavioral changes

## Usage:

When you say "실행", I will:
1. Check plan.md for next test
2. Execute RED phase (write failing test)
3. Wait for confirmation before GREEN
4. Execute GREEN phase (minimal implementation)
5. Wait for confirmation before REFACTOR
6. Execute REFACTOR if needed
7. Suggest commit when appropriate

## Discipline:
- One test at a time
- Minimum code to pass
- Refactor only when green
- Separate structural and behavioral commits
- All tests must pass before commit
