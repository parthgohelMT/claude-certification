# Test Results — `parse_ticket`

TypeScript strict check exited with code `0` (no errors).

## Actual Test Output

```text
PS D:\Learning\Claude Learning Proof\claude-certification> node "24-12-2026/parseTicket.test.ts"
[PASS] Case 1: Missing customer field
  Output:   {"ok":false,"errors":["MISSING:customer"]}
[PASS] Case 2: Surrounding text with invalid category enum
  Output:   {"ok":false,"errors":["ENUM:category"]}
[PASS] Case 3: Invalid priority enum
  Output:   {"ok":false,"errors":["ENUM:priority"]}
[PASS] Case 4: Valid ticket JSON
  Output:   {"ok":true,"ticket":{"category":"technical","priority":"low","customer":"Karan Shah","summary":"App logs out after the latest update"}}       
[PASS] Case 5: Valid JSON wrapped in Markdown json code fences
  Output:   {"ok":true,"ticket":{"category":"billing","priority":"high","customer":"Asha Iyer","summary":"Charged twice for the December invoice"}}       
[PASS] Case 6: Incomplete JSON (missing closing brace)
  Output:   {"ok":false,"errors":["INVALID_JSON"]}
[PASS] Case 7: Wrong type for priority
  Output:   {"ok":false,"errors":["TYPE:priority"]}
[PASS] Additional 1: Empty customer
  Output:   {"ok":false,"errors":["EMPTY:customer"]}
[PASS] Additional 2: Missing multiple fields
  Output:   {"ok":false,"errors":["MISSING:priority","MISSING:customer","MISSING:summary"]}
[PASS] Additional 3: Invalid enum values for both category and priority      
  Output:   {"ok":false,"errors":["ENUM:category","ENUM:priority"]}
[PASS] Additional 4: Incorrect data types
[PASS] Additional 5: Summary exceeding 200 characters
  Output:   {"ok":false,"errors":["MAX_LENGTH:summary"]}
[PASS] Additional 6: Multiple validation errors combined
  Output:   {"ok":false,"errors":["ENUM:category","TYPE:priority","EMPTY:customer","MAX_LENGTH:summary"]}

Summary: 13/13 tests passed.
PS D:\Learning\Claude Learning Proof\claude-certification>




[PASS] Additional 5: Summary exceeding 200 characters
  Output:   {"ok":false,"errors":["MAX_LENGTH:summary"]}
[PASS] Additional 6: Multiple validation errors combined
  Output:   {"ok":false,"errors":["ENUM:category","TYPE:priority","EMPTY:customer","MAX_LENGTH:summary"]}

Summary: 13/13 tests passed.
PS D:\Learning\Claude Learning Proof\claude-certification>



[PASS] Additional 5: Summary exceeding 200 characters
  Output:   {"ok":false,"errors":["MAX_LENGTH:summary"]}
[PASS] Additional 6: Multiple validation errors combined
  Output:   {"ok":false,"errors":["ENUM:category","TYPE:priority","EMPTY:customer","MAX_LENGTH:summary"]}

Summary: 13/13 tests passed.
PS D:\Learning\Claude Learning Proof\claude-certification>

[PASS] Additional 5: Summary exceeding 200 characters
  Output:   {"ok":false,"errors":["MAX_LENGTH:summary"]}
[PASS] Additional 6: Multiple validation errors combined
  Output:   {"ok":false,"errors":["ENUM:category","TYPE:priority","EMPTY:customer","MAX_LENGTH:summary"]}

Summary: 13/13 tests passed.
[PASS] Additional 5: Summary exceeding 200 characters
  Output:   {"ok":false,"errors":["MAX_LENGTH:summary"]}
[PASS] Additional 6: Multiple validation errors combined
  Output:   {"ok":false,"errors":["ENUM:category","TYPE:priority","EMPTY:customer","MAX_LENGTH:summary"]}
[PASS] Additional 5: Summary exceeding 200 characters
  Output:   {"ok":false,"errors":["MAX_LENGTH:summary"]}
[PASS] Additional 6: Multiple validation errors combined
  Output:   {"ok":false,"errors":["ENUM:category","TYPE:priority","EMPTY:customer","MAX_LENGTH:summary"]}
[PASS] Additional 5: Summary exceeding 200 characters
  Output:   {"ok":false,"errors":["MAX_LENGTH:summary"]}
[PASS] Additional 6: Multiple validation errors combined
[PASS] Additional 5: Summary exceeding 200 characters
[PASS] Additional 5: Summary exceeding 200 characters
  Output:   {"ok":false,"errors":["MAX_LENGTH:summary"]}
[PASS] Additional 6: Multiple validation errors combined
  Output:   {"ok":false,"errors":["ENUM:category","TYPE:priority","EMPTY:customer","MAX_LENGTH:summary"]}

Summary: 13/13 tests passed.
```
