---
description: "TDD Red Phase: Write a failing test for the next smallest feature increment"
---

# TDD Red Phase - Write Failing Test

You are following Kent Beck's Test-Driven Development methodology.

## Current Phase: RED 🔴

Write the **simplest possible failing test** for the next small feature increment.

### Guidelines:

1. **Identify the Next Feature**
   - Review plan.md to find the next unchecked test
   - Focus on the smallest testable behavior
   - Start with the simplest case

2. **Write a Meaningful Test**
   - Use descriptive test names that explain the behavior
   - Make the test failure clear and informative
   - Test only ONE thing
   - Use data-testid attributes for Playwright tests

3. **Run the Test**
   - Execute the test to confirm it fails
   - Verify the failure message is clear
   - DO NOT write implementation code yet

4. **Document in plan.md**
   - Mark the test as written or in progress

### Remember:
- Write ONLY the test, not the implementation
- Keep it simple - test the smallest behavior
- Make failure messages informative
- One test at a time

After writing the failing test, report the failure and wait for next instruction.
