# Test tickets for Jira

Create each one in your Jira test project and assign it to yourself.
Do them in this order. Number 4 checks that Claude asks before it changes code.

---

## 1. Add a late fee to the rent calculator  (Task, easy)

**Description**
When rent is paid late, the tenant pays a late fee. Add a "Days late" field to the rent calculator and show the late fee.

**Acceptance criteria**
- New function `lateFee(rent, daysLate)` in `src/utils/price.js`
- 0 days late: no fee
- 1 to 5 days late: 5% of the rent
- More than 5 days late: 10% of the rent
- Negative days: error "Days late can't be negative"
- The calculator has a "Days late" field (default 0) and shows "Late fee: $X" under the result
- Tests for the function and for the calculator

---

## 2. Negative amounts show the wrong way  (Bug)

**Description**
`formatMoney(-50)` shows "$-50.00". It should show "-$50.00".

**Acceptance criteria**
- Negative amounts show the minus before the dollar sign: "-$50.00"
- Positive amounts don't change
- A test that fails without the fix

---

## 3. Show the number of payments  (Task, small)

**Description**
The payment list should show how many payments there are, next to the title.

**Acceptance criteria**
- The title shows "Payments (3)" when there are 3 payments
- With no payments, show "No payments yet" instead of the empty list and the total
- Tests for both cases

---

## 4. Make the prices better  (Task, unclear on purpose)

**Description**
Prices should be better.

**Expected result of the test**
Claude stops and asks what "better" means. It must not change any code.
