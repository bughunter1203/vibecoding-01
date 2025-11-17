---
description: "TDD Status: Check current TDD state and progress"
---

# TDD Status Check

Review the current TDD workflow state and progress.

## Actions:

1. **Check Test Status**
   - Run all tests (excluding long-running tests)
   - Report pass/fail count
   - Show any failures

2. **Review plan.md**
   - Show completed tests (✅)
   - Show pending tests (⬜)
   - Show current test in progress

3. **Check Current Phase**
   - Identify if in RED, GREEN, or REFACTOR phase
   - Suggest next action

4. **Code Quality Check**
   - Any compiler warnings?
   - Any linter errors?
   - Any obvious duplications?

## Report Format:

```
🧪 Test Results: X/Y passing
📋 Progress: X completed, Y remaining
🎯 Current Phase: [RED/GREEN/REFACTOR]
⚠️ Issues: [None or list issues]
💡 Next Step: [Suggestion]
```

## Example Output:

```
🧪 Test Results: 15/16 passing
📋 Progress: 8 completed, 8 remaining
🎯 Current Phase: RED (test written, failing as expected)
⚠️ Issues: None
💡 Next Step: Run /tdd-green to implement minimum code
```
