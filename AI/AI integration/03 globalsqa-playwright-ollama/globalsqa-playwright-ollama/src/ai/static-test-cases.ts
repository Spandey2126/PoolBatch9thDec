export const staticTestCases = `GLOBALSQA SAMPLE PAGE TEST CASES
URL: https://www.globalsqa.com/samplepagetest/

FUNCTIONAL TEST CASES

TC-F-001 | Page loads successfully
Steps: Open the target URL.
Expected Result: Page loads with HTTP success and displays the sample form.

TC-F-002 | Submit form with valid mandatory data
Steps: Enter valid name, email, website, experience, expertise, education and comment; submit.
Expected Result: Form is accepted and a confirmation message or successful submission behavior appears.

TC-F-003 | Validate email input
Steps: Enter an invalid email value and attempt submission.
Expected Result: Browser or application validation prevents submission or displays an email validation message.

TC-F-004 | Validate website input
Steps: Enter a malformed website value and submit.
Expected Result: Invalid URL is rejected when URL validation is enabled.

TC-F-005 | Expertise multi-selection
Steps: Select more than one expertise checkbox.
Expected Result: All selected expertise values remain selected.

TC-F-006 | Education single-selection
Steps: Select one education radio option, then select another.
Expected Result: Only the latest education option remains selected.

TC-F-007 | Experience selection
Steps: Select an experience value from the dropdown.
Expected Result: Selected experience is displayed and retained.

TC-F-008 | Comments accepts normal text
Steps: Enter a sentence in the comments field.
Expected Result: The entered text is visible and unchanged.

TC-F-009 | Comments handles boundary-length text
Steps: Enter a long text string in comments.
Expected Result: Field remains stable and handles input according to its configured maximum length.

TC-F-010 | File upload accepts supported file
Steps: Upload a small text file.
Expected Result: Uploaded file name is shown or accepted by the form.

TC-F-011 | Alert action works
Steps: Click the alert-related button, if present.
Expected Result: Browser alert appears and can be dismissed.

TC-F-012 | Reset/clear behavior
Steps: Populate fields and refresh or use reset if present.
Expected Result: Form returns to its default state.

TC-F-013 | Keyboard-only form completion
Steps: Navigate controls using Tab, Space and Arrow keys.
Expected Result: All interactive controls are reachable and usable.

TC-F-014 | Required-field validation
Steps: Leave required fields empty and submit.
Expected Result: Submission is blocked and required fields are identified.

TC-F-015 | Special characters in name/comments
Steps: Enter apostrophes, hyphens and common punctuation.
Expected Result: Valid characters are accepted without UI breakage.

NON-FUNCTIONAL TEST CASES

TC-NF-001 | Page load performance
Steps: Measure navigation time.
Expected Result: Page loads within the configured threshold (default 8000 ms).

TC-NF-002 | Basic accessibility structure
Steps: Check page title, main heading/form labels and keyboard focusability.
Expected Result: Meaningful title exists and interactive controls are operable.

TC-NF-003 | Responsive layout
Steps: Open page at desktop, tablet and mobile viewport widths.
Expected Result: No critical form controls are clipped or inaccessible.

TC-NF-004 | Broken resource check
Steps: Capture failed requests and HTTP responses >= 400.
Expected Result: No critical first-party resource fails.

TC-NF-005 | Console error check
Steps: Record browser console errors during load and interaction.
Expected Result: No uncaught critical JavaScript errors occur.

TC-NF-006 | Security-sensitive transport
Steps: Verify final page URL protocol.
Expected Result: Page is served over HTTPS.

TC-NF-007 | Cross-browser compatibility
Steps: Run the test suite on Chromium, Firefox and WebKit after enabling those projects.
Expected Result: Core form behavior is consistent.

TC-NF-008 | Stability under repeated navigation
Steps: Load the page several times in sequence.
Expected Result: Page remains available and form controls continue to render.

TC-NF-009 | Input robustness
Steps: Enter long strings and common HTML/script-like text as plain input.
Expected Result: Application remains stable and does not execute input as script.

TC-NF-010 | Usability of validation feedback
Steps: Trigger validation errors.
Expected Result: Feedback is visible, understandable and located near the affected control.
`;
