# AIUB Course Registration System

**Course:** Advanced Programming in Web Technologies  
**Assignment:** Final Lab Task 1  
**Student:** Masudur Rahman  
**Student ID:** 23-50797-1

A four-page course registration system built with Next.js App Router, React, TypeScript, and Tailwind CSS. Students can browse 11 offered courses, check prerequisites, and register for up to 17 credits. Each course has a maximum of 40 seats.

## Run Locally

From the repository root, run:

```bash
cd "Final/Lab Task 1/AIUB_Course_Registration_System"
npm ci
npm run dev
```

Open [http://localhost:3000/registration](http://localhost:3000/registration) in your browser.

## Pages

| Page | Route | Purpose |
| --- | --- | --- |
| Home | `/registration` | Shows the student profile, completed courses, and registration rules. |
| Offered Courses | `/registration/courses` | Lists all 11 courses with credits, prerequisites, and seat availability. |
| Course Detail | `/registration/courses/[code]` | Shows course details and checks prerequisite eligibility. Unknown course codes open a 404 page. |
| Register | `/registration/register` | Lets the student take or drop courses and see updated seat counts and total credits. |

## Registration Rules

Clicking **Take** runs four checks in order. The first failed check displays a red error message.

1. **Duplicate:** The student can register for a course only once.
2. **Prerequisite:** The student must have passed every prerequisite. For example, registering for Data Structure this semester does not satisfy the prerequisite for Algorithms.
3. **Seat limit:** A course accepts registrations while its enrollment is below 40.
4. **Credit limit:** Adding the course must keep total registered credits at or below 17.

A successful registration displays a green message, adds the course to the registered list, and uses one seat. Clicking **Drop** returns the seat and subtracts the course credits. The Register page uses React state, so refreshing it starts a new registration session.

## Project Structure

| Folder | Contents |
| --- | --- |
| [`AIUB_Course_Registration_System/`](AIUB_Course_Registration_System/) | Runnable Next.js application |
| [`code/registration/`](code/registration/) | Submission copy of the four pages, shared navigation layout, and course data |
| [`screenshots/`](screenshots/) | Twelve screenshots documenting the lab tests |

## Test Results

| Test | Result | Screenshot |
| --- | --- | --- |
| Home page | Displays student information and all four registration rules. |<img width="1917" height="994" alt="ss01_home" src="https://github.com/user-attachments/assets/d5f339f4-f62b-484b-b52a-f8e5426dceb7" />

| Course list | Shows 11 courses. CSC 1205 and CSC 4182 display **FULL**. | [02 — Courses](screenshots/ss02_courses.png) |
| Course eligibility | Algorithms shows **Not eligible: missing CSC 2106**. | [03 — Course detail](screenshots/ss03_detail.png) |
| Unknown course | Opening `/registration/courses/XYZ-9999` displays the 404 page. | [04 — Not found](screenshots/ss04_notfound.png) |
| Initial registration | The registered list is empty and total credits are **0/17**. | [05 — Register](screenshots/ss05_register.png) |
| Successful registration | Taking CSC 2106 increases enrollment from **38/40 to 39/40** and total credits to **3/17**. | [06 — Success](screenshots/ss06_success.png) |
| Duplicate registration | A second attempt to take CSC 2106 shows an error. | [07 — Duplicate](screenshots/ss07_duplicate.png) |
| Missing prerequisite | Taking CSC 2211 is blocked because CSC 2106 has not been completed. | [08 — Prerequisite](screenshots/ss08_prereq.png) |
| Full course | Taking CSC 1205 is blocked at **40/40** seats. | [09 — Full course](screenshots/ss09_full.png) |
| Credit limit | At **17/17** credits, the system rejects the one-credit CSC 2107 course. | [10 — Credit limit](screenshots/ss10_credit.png) |
| Drop and register | Dropping PHY 1101 returns its seat to **12/40**. Taking CSC 2107 then brings total credits to **15/17**. | [11 — Final state](screenshots/ss11_drop_final.png) |
| Validation code | The `handleTake` function shows all four checks in the required order. | [12 — Code](screenshots/ss12_code.png) |
