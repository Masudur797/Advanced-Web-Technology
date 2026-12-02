# AIUB Course Registration System

**Course:** Advanced Programming in Web Technologies  
**Assignment:** Final Lab Task 1  
**Student:** Masudur Rahman  
**Student ID:** 23-50797-1
**Course Teacher:** SULTANUL ARIFEEN HAMIM  
Department of Computer Science  
American International University-Bangladesh (AIUB)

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

| Course list | Shows 11 courses. CSC 1205 and CSC 4182 display **FULL**. |<img width="1919" height="1036" alt="ss02_courses" src="https://github.com/user-attachments/assets/7a040cff-4ef5-47ac-b907-f5a22bc9ea03" />
|
| Course eligibility | Algorithms shows **Not eligible: missing CSC 2106**. | <img width="1909" height="1034" alt="ss03_detail" src="https://github.com/user-attachments/assets/de124aa4-49f0-406b-a275-449a384739d0" />

| Unknown course | Opening `/registration/courses/XYZ-9999` displays the 404 page. | <img width="1879" height="1020" alt="ss04_notfound" src="https://github.com/user-attachments/assets/37ee9b57-b8b5-430d-b7c4-81f0ea07451b" />

| Initial registration | The registered list is empty and total credits are **0/17**. |<img width="1905" height="1039" alt="ss05_register" src="https://github.com/user-attachments/assets/4ced1366-0062-4b33-945e-1b7a88097cb8" />

| Successful registration | Taking CSC 2106 increases enrollment from **38/40 to 39/40** and total credits to **3/17**. | <img width="1917" height="1036" alt="ss06_success" src="https://github.com/user-attachments/assets/918852bc-14fc-4b94-8928-4f2e98cbe9bb" />

| Duplicate registration | A second attempt to take CSC 2106 shows an error. | <img width="1907" height="1021" alt="ss07_duplicate" src="https://github.com/user-attachments/assets/1038def0-3329-49f0-bcf1-304d64f580eb" />

| Missing prerequisite | Taking CSC 2211 is blocked because CSC 2106 has not been completed. |<img width="1914" height="1034" alt="ss08_prereq" src="https://github.com/user-attachments/assets/46f7cb26-5c18-437e-9985-df893ad363ff" />

| Full course | Taking CSC 1205 is blocked at **40/40** seats. |<img width="1914" height="1029" alt="ss09_full" src="https://github.com/user-attachments/assets/13900c98-046d-4531-b127-9432791952b7" />

| Credit limit | At **17/17** credits, the system rejects the one-credit CSC 2107 course. |<img width="1906" height="1033" alt="ss10_credit" src="https://github.com/user-attachments/assets/73395441-4ff0-4a24-aa21-c759185abf9d" />

| Drop and register | Dropping PHY 1101 returns its seat to **12/40**. Taking CSC 2107 then brings total credits to **15/17**. |<img width="1905" height="1038" alt="ss11_drop_final" src="https://github.com/user-attachments/assets/6fe9e158-9582-4565-8bce-77e873d33c99" />

| Validation code | The `handleTake` function shows all four checks in the required order. |<img width="1919" height="1079" alt="ss12_code" src="https://github.com/user-attachments/assets/b34286c7-743a-4f66-abf4-beaf2c9fc9f7" />


